import { Inter } from "next/font/google";
import Navigation from "@/components/Navigation";
import { KameleoonHydrationReady } from "@/integrations/Kameleoon/KameleoonHydrationReady";
import { KameleoonHead } from "@/integrations/Kameleoon/KameleoonHead";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <KameleoonHead />
            </head>
            <body className={inter.className}>
                <KameleoonHydrationReady />
                <div className="min-h-screen bg-background">
                    <Navigation />
                    <main className="container mx-auto px-4 py-8">{children}</main>
                </div>
            </body>
        </html>
    );
}
