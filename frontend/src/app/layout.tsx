import type {Metadata} from "next";
import type {ReactNode} from "react";
import "./globals.css";
import StoreHeader from "@/components/layout/StoreHeader";

export const metadata: Metadata = {
    title: {
        default: "فروشگاه مدرن", template: "%s | فروشگاه مدرن",
    },
    description: "خرید آنلاین انواع کالای دیجیتال، لوازم خانگی، پوشاک و محصولات متنوع",
    applicationName: "فروشگاه مدرن",
}

export default function RootLayout({children}: { children: ReactNode }) {
    return (
        <html lang="fa" dir="rtl">
            <body>
                <StoreHeader/>
                {children}
            </body>
        </html>
    );
}
