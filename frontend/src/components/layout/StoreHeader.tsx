import Link from "next/link";
import styles from "./StoreHeader.module.css";

export default function StoreHeader() {
    return (
        <header className={styles.header}>
            <div className={styles.topBar}>
                <div className={styles.container}>
                    <span>فروشگاه مدرن؛ تجربه‌ای متفاوت از خرید آنلاین</span>
                    <span>پشتیبانی و پاسخگویی به مشتریان</span>
                </div>
            </div>

            <div className={styles.mainHeader}>
                <div className={styles.container}>
                    <Link href="/" className={styles.logo}>
                        فروشگاه <strong>مدرن</strong>
                    </Link>

                    <form action="/search" method="GET" className={styles.search}>
                        <input
                            type="search"
                            name="q"
                            placeholder="جستجو در میان هزاران محصول..."
                            aria-label="جستجوی محصولات"
                        />
                        <button type="submit" aria-label="جستجو">
                            جستجو
                        </button>
                    </form>

                    <div className={styles.actions}>
                        <Link href="/my-account">ورود | ثبت‌نام</Link>
                        <Link href="/cart" className={styles.cart}>
                            سبد خرید
                            <span>۰</span>
                        </Link>
                    </div>
                </div>
            </div>

            <nav className={styles.navigation}>
                <div className={styles.container}>
                    <Link href="/categories">دسته‌بندی کالاها</Link>
                    <Link href="/offers">پیشنهادهای ویژه</Link>
                    <Link href="/bestsellers">پرفروش‌ترین‌ها</Link>
                    <Link href="/newest">جدیدترین محصولات</Link>
                </div>
            </nav>
        </header>
    );
}
