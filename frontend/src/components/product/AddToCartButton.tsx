"use client";

import { useState } from "react";

type AddToCartButtonProps = {
    productId: number;
    disabled?: boolean;
};

export default function AddToCartButton({
                                            productId,
                                            disabled = false,
                                        }: AddToCartButtonProps) {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function handleAddToCart() {
        console.log("Add to cart button clicked");

        try {
            setLoading(true);
            setMessage("");

            // دریافت Cart-Token در صورت نداشتن کوکی
            const cartResponse = await fetch("/api/cart");

            if (!cartResponse.ok) {
                throw new Error("دریافت سبد خرید ناموفق بود.");
            }

            // افزودن محصول به سبد خرید
            const response = await fetch("/api/cart/items", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    productId,
                    quantity: 1,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "افزودن محصول ناموفق بود.");
            }

            setMessage("محصول با موفقیت به سبد خرید اضافه شد.");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "خطای غیرمنتظره‌ای رخ داد."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <button
                type="button"
                className="btn btn-danger"
                onClick={handleAddToCart}
                disabled={disabled || loading}
            >
                {loading ? "در حال افزودن..." : "افزودن به سبد خرید"}
            </button>

            {message && (
                <p className="mt-2 mb-0" role="status">
                    {message}
                </p>
            )}
        </div>
    );
}