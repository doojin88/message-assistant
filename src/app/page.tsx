"use client";

import { MessageWorkspace } from "@/components/features/MessageWorkspace";
import { Header } from "@/components/features/Header";
import { Toaster } from "@/components/ui/sonner";

export default function Home() {
    return (
        <>
            <Header />
            <main className="flex-1 flex flex-col items-center w-full px-4 sm:px-6 py-8 sm:py-12">
                <div className="w-full max-w-[960px] flex flex-col gap-8 animate-fade-in">
                    <div className="flex flex-col gap-2 pb-2">
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-text-main dark:text-white tracking-tight leading-tight">
                            메시지 초안 작성
                        </h1>
                        <p className="text-text-muted dark:text-gray-400 text-base sm:text-lg max-w-2xl">
                            자유롭게 생각을 적은 후, 페르소나를 선택하여 톤앤매너를 즉시 다듬어보세요.
                        </p>
                    </div>
                    <MessageWorkspace />
                    <div className="text-center pb-8">
                        <p className="text-xs text-text-muted dark:text-gray-500">
                            AI가 생성한 내용은 부정확할 수 있습니다. 전송 전 확인해주세요.
                        </p>
                    </div>
                </div>
            </main>
            <Toaster />
        </>
    );
}
