import styles from "./page.module.css";
import { getProducts } from "@/lib/woocommerce";

type Product = {
  id: number;
  name: string;
  slug: string;
  prices: {
    price: string;
    currency_code: string;
    currency_minor_unit: number;
  };
  is_in_stock: boolean;
};

function formatPrice(price: string) {
  // WooCommerce قیمت را به ریال برمی‌گرداند؛
  // در فروشگاه آن را به تومان تبدیل می‌کنیم.
  const toman = Number(price) / 10;

  return new Intl.NumberFormat("fa-IR").format(toman);
}

export default async function Home() {
  let products: Product[] = [];
  let error = false;

  try {
    products = await getProducts();
  } catch (e) {
    console.error("WooCommerce API error:", e);
    error = true;
  }

  return (
      <main className={styles.page} dir="rtl">
        <header className={styles.header}>
          <h1>فروشگاه مدرن</h1>
          <p>محصولات فروشگاه</p>
        </header>

        <section className={styles.products}>
          {error ? (
              <p>دریافت محصولات با خطا مواجه شد.</p>
          ) : products.length === 0 ? (
              <p>در حال حاضر محصولی برای نمایش وجود ندارد.</p>
          ) : (
              products.map((product) => (
                  <article className={styles.card} key={product.id}>
                    <h2>{product.name}</h2>

                    <p className={styles.price}>
                      {formatPrice(product.prices.price)} تومان
                    </p>

                    <span
                        className={
                          product.is_in_stock
                              ? styles.available
                              : styles.unavailable
                        }
                    >
                {product.is_in_stock ? "موجود در انبار" : "ناموجود"}
              </span>
                  </article>
              ))
          )}
        </section>
      </main>
  );
}
