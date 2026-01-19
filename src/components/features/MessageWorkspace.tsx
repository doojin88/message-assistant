"use client";

import { useState } from "react";
import { usePersonaStore } from "@/hooks/usePersonaStore";
import { PersonaGrid } from "./PersonaGrid";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

export function MessageWorkspace() {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);
    const { selectedPersonaId, personas } = usePersonaStore();

    const handleGenerate = async () => {
        if (!input.trim()) {
            toast.error("메시지를 입력해주세요.");
            return;
        }
        if (!selectedPersonaId) {
            toast.error("페르소나를 선택해주세요.");
            return;
        }

        const persona = personas.find(p => p.id === selectedPersonaId);
        if (!persona) return;

        setLoading(true);
        setOutput("");
        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: input,
                    personaPrompt: persona.prompt,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "메시지 생성에 실패했습니다.");
            }

            setOutput(data.result);
            toast.success("메시지가 변환되었습니다!");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "오류가 발생했습니다.");
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        if (!output) return;
        navigator.clipboard.writeText(output);
        toast.success("클립보드에 복사되었습니다.");
    };

    return (
        <div className="flex w-full flex-col gap-8">
            {/* 원본 메시지 입력 */}
            <div className="group relative bg-surface-light dark:bg-surface-dark rounded-xl shadow-soft dark:shadow-none border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary">
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 pointer-events-none">
                    <span className="material-symbols-outlined text-gray-400 text-sm">edit_note</span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">원본 메시지</span>
                </div>
                <Textarea
                    className="w-full min-h-[180px] pt-12 pb-4 px-4 sm:px-6 resize-y bg-transparent border-none text-text-main dark:text-gray-100 placeholder:text-gray-400 focus:ring-0 text-base sm:text-lg leading-relaxed"
                    placeholder="변환할 내용을 입력하세요 (예: 내일 회의 늦는다고 말해줘)"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    maxLength={2000}
                />
                <div className="absolute bottom-3 right-4 text-xs text-gray-400 font-medium">
                    {input.length} / 2000
                </div>
            </div>

            {/* 페르소나 선택 */}
            <div className="flex flex-col gap-4" data-persona-section>
                <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-text-main dark:text-gray-200 uppercase tracking-wider flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-base">style</span>
                        페르소나 선택
                    </label>
                </div>
                <PersonaGrid />
            </div>

            {/* 메시지 변환하기 버튼 */}
            <div className="flex justify-center pt-2 pb-4">
                <button
                    onClick={handleGenerate}
                    disabled={loading || !input.trim() || !selectedPersonaId}
                    className="relative overflow-hidden group w-full max-w-sm rounded-xl h-14 bg-primary text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                    <div className="relative flex items-center justify-center gap-2">
                        {loading ? (
                            <>
                                <span className="material-symbols-outlined animate-spin">refresh</span>
                                <span className="text-lg font-bold tracking-wide">변환 중...</span>
                            </>
                        ) : (
                            <>
                                <span className="text-lg font-bold tracking-wide">메시지 변환하기</span>
                                <span className="material-symbols-outlined">auto_awesome</span>
                            </>
                        )}
                    </div>
                </button>
            </div>

            {/* 변환된 메시지 결과 */}
            <div className="relative rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-[#202327] p-1 transition-all">
                <div
                    className="absolute top-0 left-0 w-full h-full pointer-events-none rounded-xl"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 50% 0%, rgba(45, 71, 78, 0.03) 0%, transparent 70%)",
                    }}
                ></div>
                <div className="relative flex flex-col p-5 sm:p-7 min-h-[200px]">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 text-primary dark:text-gray-300">
                            <span className="material-symbols-outlined">lightbulb</span>
                            <span className="text-sm font-bold uppercase tracking-wider">변환된 메시지</span>
                        </div>
                        {output && (
                            <button
                                onClick={handleCopy}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-600 text-text-main dark:text-gray-300 text-xs font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
                            >
                                <span className="material-symbols-outlined text-sm">content_copy</span>
                                복사하기
                            </button>
                        )}
                    </div>
                    <div className="flex-1 text-text-main dark:text-gray-200 text-lg leading-relaxed font-normal opacity-90 select-text">
                        {loading ? (
                            <div className="space-y-3">
                                <Skeleton className="h-4 w-[90%]" />
                                <Skeleton className="h-4 w-[80%]" />
                                <Skeleton className="h-4 w-[85%]" />
                            </div>
                        ) : output ? (
                            <div className="whitespace-pre-wrap">{output}</div>
                        ) : (
                            <div className="flex h-full flex-col items-center justify-center text-center text-text-muted dark:text-gray-500 opacity-50">
                                <span className="material-symbols-outlined text-4xl mb-2">auto_awesome</span>
                                <p>페르소나를 선택하고 메시지를 입력한 후<br />변환하기 버튼을 눌러주세요.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
