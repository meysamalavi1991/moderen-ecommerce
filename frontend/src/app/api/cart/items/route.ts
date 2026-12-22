import axios from "axios";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const productId = Number(body.productId);
        const quantity = Number(body.quantity ?? 1);

        if (
            !Number.isInteger(productId) ||
            productId <= 0 ||
            !Number.isInteger(quantity) ||
            quantity <= 0
        ) {
            return NextResponse.json(
                { message: "اطلاعات محصول نامعتبر است." },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
        const cartToken = cookieStore.get("wc_cart_token")?.value;

        const response = await axios.post(
            "http://nginx/wp-json/wc/store/v1/cart/add-item",
            {
                id: productId,
                quantity,
            },
            {
                headers: {
                    Host: "cms.shop.local",
                    ...(cartToken && { "Cart-Token": cartToken }),
                },
            }
        );

        const nextResponse = NextResponse.json(response.data);

        const newCartToken = response.headers["cart-token"];

        if (newCartToken) {
            nextResponse.cookies.set("wc_cart_token", newCartToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                maxAge: 60 * 60 * 24 * 30,
            });
        }

        return nextResponse;
    } catch (error) {
        console.error("Add to cart failed:", error);

        return NextResponse.json(
            { message: "افزودن محصول به سبد خرید ناموفق بود." },
            { status: 500 }
        );
    }
}
