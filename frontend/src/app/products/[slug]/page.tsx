import axios from "axios";
import Link from "next/link";
import {formatPrice, getDiscountPercentage} from "@/lib/format-price";
import AddToCartButton from "@/components/product/AddToCartButton";
import { Suspense } from "react";

type Product = {
    id: number;
    name: string;
    description: string;
    short_description: string;
    prices: {
        price: string;
        regular_price: string;
        sale_price: string;
        currency_code: string;
    };
    images: {
        id: number;
        src: string;
        alt: string;
    }[];
    is_in_stock: boolean;
    is_purchasable: boolean;
};

type ProductPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

async function ProductContent({params,}: ProductPageProps) {
    const {slug} = await params;

    let product: Product | null = null;

    try {
        const response = await axios.get(
            `http://nginx/wp-json/wc/store/v1/products/${slug}`,
            {
                headers: {
                    Host: "cms.shop.local",
                }
            }
        );

        product = response.data ?? null;
    } catch (error) {
        console.log("Product fetch failed:", error);
    }

    if (!product) {
        return (
            <main className="container py-5">
                <h1>محصول پیدا نشد!</h1>
                <Link href="/">بازگشت به فروشگاه</Link>
            </main>
        );
    }

    const discountPercentage = getDiscountPercentage(product.prices.regular_price, product.prices.sale_price);
    const hasDiscount = discountPercentage > 0;

    const canPurchase = product.is_in_stock && product.is_purchasable;

    return (
        <main className="container py-5">
            <div className="row g-4">
                <div className="col-md-5">
                    {product.images[0] && (
                        <img src={product.images[0].src}
                             alt={product.images[0].alt || product.name}
                             className="img-fluid rounded"
                        />
                    )}
                </div>

                <div className="col-md-7">
                    <h1 className="mb-3">{product.name}</h1>

                    <div className="mb-4">
                        {hasDiscount && (
                            <div className="d-flex align-items-center gap-2 mb-2">
                                <span className="badge bg-danger">{discountPercentage}٪ تخفیف</span>

                                <del className="text-secondary">
                                    {formatPrice(product.prices.regular_price)}
                                </del>
                            </div>
                        )}

                        <p className="fs-4 fw-bold text-danger mb-0">
                            {formatPrice(product.prices.price)}
                        </p>
                    </div>

                    <div className="mb-4">
                        {canPurchase ? (
                            <span className="badge bg-success fs-6">موجود و آماده خرید</span>
                        ) : product.is_in_stock ?  (
                            <span className="badge bg-warning text-dark fs-6">فعلاً امکان خرید وجود ندارد</span>
                        ) : (
                            <span className="badge bg-secondary fs-6">ناموجود</span>
                        )}
                    </div>

                    <AddToCartButton productId={product.id} disabled={!canPurchase}/>

                    <div className="mb-4" dangerouslySetInnerHTML={{
                        __html: product.short_description,
                    }}/>

                    <div dangerouslySetInnerHTML={{
                        __html: product.description,
                    }}/>
                </div>
            </div>
        </main>
    );
}

export default function ProductPage({ params }: ProductPageProps) {
    return (
        <Suspense fallback={
            <main className="container py-5">
                <p>در حال دریافت اطلاعات محصول...</p>
            </main>
        }>
            <ProductContent params={params} />
        </Suspense>
    );
}