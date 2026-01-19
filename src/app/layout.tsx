import type { Metadata } from "next";
import { Noto_Sans_KR, Manrope } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
    subsets: ["latin"],
    weight: ["300", "400", "500", "700", "900"],
    variable: "--font-noto-sans-kr",
});

const manrope = Manrope({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-manrope",
});

export const metadata: Metadata = {
    title: "메시지 어시스턴트 대시보드",
    description: "Transform your messages with AI",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ko" className="light">
            <head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className={`${notoSansKR.variable} ${manrope.variable} font-display`}>
                {children}
            </body>
        </html>
    );
}
