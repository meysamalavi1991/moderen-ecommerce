export function formatPrice(price: string): string {
    const rial = Number(price);
    if (!Number.isFinite(rial)) return "قیمت نامشخص";

    const toman = rial / 10;
    return `${new Intl.NumberFormat("fa-IR").format(toman)} تومان`;
}

export function getDiscountPercentage(regularPrice: string, salePrice: string): number {
    const regular = Number(regularPrice);
    const sale = Number(salePrice);

    if (!Number.isFinite(regular) || !Number.isFinite(sale) || regular <= 0 || sale <= 0 || sale >= regular) return 0;

    return Math.round(((regular-sale) / regular) * 100);
}