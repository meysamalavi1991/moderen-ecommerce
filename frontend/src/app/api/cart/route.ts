import axios from "axios";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const response = await axios.get(
            "http://nginx/wp-json/wc/store/v1/cart",
            {
                headers: {
                    Host: "cms.shop.local",
                },
            }
        );

        const cartToken = response.headers["cart-token"];

        const nextResponse = NextResponse.json(response.data);

        if (cartToken) {
            nextResponse.cookies.set("wc_cart_token", cartToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                maxAge: 60 * 60 * 24 * 30,
            });
        }

        return nextResponse;
    } catch (error) {
        console.error("Cart fetch failed:", error);

        return NextResponse.json(
            { message: "دریافت سبد خرید با خطا مواجه شد." },
            { status: 500 }
        );
    }
}