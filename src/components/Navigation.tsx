"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    { href: "/", label: "Home" },
    { href: "/landing", label: "Landing" },
    { href: "/pricing", label: "Pricing" },
    { href: "/features", label: "Features" },
];

const Navigation = () => {
    const pathname = usePathname();

    return (
        <nav className="bg-white shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <Link href="/" className="text-xl font-bold text-gray-800">
                        A/B Testing App
                    </Link>

                    <div className="flex space-x-6">
                        {links.map(({ href, label }) => {
                            const isActive = pathname === href;
                            const className = isActive
                                ? "bg-blue-100 text-blue-700"
                                : "text-gray-600 hover:text-gray-800 hover:bg-gray-100";
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${className}`}
                                >
                                    {label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
