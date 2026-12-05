import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Todd Burleson | Author & Maker",
    description: "Portfolio of Todd Burleson - Author, Artist, Photographer, and Community Builder.",
    icons: {
        icon: '/images/logo.png',
    },
    other: {
        'p:domain_verify': '096ee5eb925ffddae38ddd4c76af72b8',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
                suppressHydrationWarning
            >
                <SmoothScroll />
                {children}
            </body>
        </html>
    );
}
