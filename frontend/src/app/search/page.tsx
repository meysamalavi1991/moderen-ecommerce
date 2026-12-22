import axios from "axios";
import Link from "next/link";

type Product = {
    id: number;
    name: string;
    slug: string;
    permalink: string;
    images: {
        id: number;
        src: string;
        alt: string;
    }[];
};

type SearchPageProps = {
    searchParams: Promise<{
        q?: string;
    }>;
};

export default async function SearchPage({searchParams, }: SearchPageProps) {
    const { q } = await searchParams;
    const query = q?.trim() ?? "";

    let products: Product[] = [];

    if (query) {
        try {
            const response = await axios.get(
                "http://nginx/wp-json/wc/store/v1/products",
                {
                    params: {
                        search: query,
                    },
                    headers: {
                        Host: "cms.shop.local",
                    },
                }
            );

            products = response.data;
        } catch (error) {
            console.error("Product search failed:", error);
        }
    }

    return (
        <main className="container py-5">
            <h1 className="mb-4">جستجوی محصولات</h1>

            {query ? (
                <p>نتایج جستجو برای: <strong>{query}</strong></p>
            ) : (
                <p>لطفاً عبارت موردنظر خود را جستجو کنید.</p>
            )}

            {query && products.length === 0 && (
                <p>محصولی با این عبارت پیدا نشد.</p>
            )}

            <div className="row g-4">
                {products.map(product => (
                    <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                        <article className="card h-100">
                            {product.images[0] && (
                                <img
                                    src={product.images[0].src}
                                    alt={product.images[0].alt || product.name}
                                    className="card-img-top p-3"/>
                            )}

                            <div className="card-body">
                                <h2 className="h6 card-title">{product.name}</h2>
                                <Link href={`/products/${product.slug}`} className="btn btn-outline-primary btn-sm">مشاهده محصول</Link>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </main>
    );
}
