"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Header() {
    const pathname = usePathname();
    const isPersonasPage = pathname === "/personas";

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-border-dark bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md px-10 py-3">
            <Link href="/" className="flex items-center gap-4">
                <div className="size-8 flex items-center justify-center bg-primary text-white rounded-lg">
                    <span className="material-symbols-outlined text-xl">auto_fix_high</span>
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-tight">메시지 어시스턴트</h2>
            </Link>
            <div className="flex items-center gap-8">
                <nav className="hidden md:flex items-center gap-6">
                    <Link
                        href="/"
                        className={cn(
                            "text-sm font-medium transition-colors",
                            pathname === "/"
                                ? "text-primary dark:text-white"
                                : "text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white"
                        )}
                    >
                        대시보드
                    </Link>
                    <Link
                        href="/personas"
                        className={cn(
                            "text-sm font-medium px-3 py-1.5 rounded-full transition-colors",
                            isPersonasPage
                                ? "text-primary dark:text-white bg-primary/10 dark:bg-primary/20 font-bold"
                                : "text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white"
                        )}
                    >
                        페르소나
                    </Link>
                    <a
                        className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white text-sm font-medium transition-colors"
                        href="#"
                    >
                        기록
                    </a>
                    <a
                        className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white text-sm font-medium transition-colors"
                        href="#"
                    >
                        설정
                    </a>
                </nav>
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-9 ring-2 ring-white dark:ring-[#2d333b] bg-gray-200 dark:bg-gray-700"></div>
            </div>
        </header>
    );
}
