"use client";

import { Persona } from "@/hooks/usePersonaStore";
import { usePersonaStore } from "@/hooks/usePersonaStore";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface PersonaTableProps {
    personas: Persona[];
    onEdit: (persona: Persona) => void;
    onDuplicate: (persona: Persona) => void;
}

const getIconName = (name: string): string => {
    if (name.includes("Business")) return "business_center";
    if (name.includes("Friendly")) return "sentiment_satisfied";
    if (name.includes("SNS")) return "forum";
    if (name.includes("Polite")) return "diversity_1";
    if (name.includes("Report") || name.includes("Concise")) return "summarize";
    return "style";
};

const getIconColor = (name: string): string => {
    if (name.includes("Business")) return "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400";
    if (name.includes("Friendly")) return "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400";
    if (name.includes("SNS")) return "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400";
    if (name.includes("Polite")) return "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400";
    if (name.includes("Report") || name.includes("Concise")) return "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400";
    return "bg-gray-50 dark:bg-gray-900/20 text-gray-600 dark:text-gray-400";
};

const getDisplayName = (name: string): string => {
    if (name.includes("Business")) return "프로페셔널";
    if (name.includes("Friendly")) return "친근함";
    if (name.includes("SNS")) return "SNS 캐주얼";
    if (name.includes("Polite")) return "정중한 존댓말";
    if (name.includes("Report") || name.includes("Concise")) return "요약 보고";
    return name;
};

const getDisplayDescription = (name: string, description: string): string => {
    if (name.includes("Business")) return "공식적인 어조";
    if (name.includes("Friendly")) return "편안한 어조";
    if (name.includes("SNS")) return "짧고 매력적임";
    if (name.includes("Polite")) return "존중과 예의";
    if (name.includes("Report") || name.includes("Concise")) return "직설적이고 사실 기반";
    return description;
};

export function PersonaTable({ personas, onEdit, onDuplicate }: PersonaTableProps) {
    const { deletePersona } = usePersonaStore();

    const handleDelete = (persona: Persona) => {
        if (persona.isDefault) {
            toast.error("기본 페르소나는 삭제할 수 없습니다.");
            return;
        }
        if (confirm("정말 이 페르소나를 삭제하시겠습니까?")) {
            deletePersona(persona.id);
            toast.success("페르소나가 삭제되었습니다.");
        }
    };

    if (personas.length === 0) {
        return (
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-border-light dark:border-border-dark p-12 text-center">
                <p className="text-gray-500 dark:text-gray-400">표시할 페르소나가 없습니다.</p>
            </div>
        );
    }

    return (
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-border-light dark:border-border-dark overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-border-light dark:border-border-dark bg-gray-50/50 dark:bg-white/5 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
                        <th className="px-6 py-4 w-[25%]">이름</th>
                        <th className="px-6 py-4 w-[50%]">설명/프롬프트</th>
                        <th className="px-6 py-4 w-[10%] text-center">유형</th>
                        <th className="px-6 py-4 w-[15%] text-right">작업</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark">
                    {personas.map((persona) => {
                        const iconName = getIconName(persona.name);
                        const iconColor = getIconColor(persona.name);
                        const displayName = getDisplayName(persona.name);
                        const displayDescription = getDisplayDescription(persona.name, persona.description);

                        return (
                            <tr
                                key={persona.id}
                                className="group hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                            >
                                <td className="px-6 py-4 align-top">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className={cn(
                                                "size-10 rounded-lg flex items-center justify-center",
                                                iconColor
                                            )}
                                        >
                                            <span className="material-symbols-outlined">{iconName}</span>
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-text-main dark:text-white">
                                                {displayName}
                                            </div>
                                            <div className="text-xs text-gray-400 mt-0.5">{displayDescription}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed">
                                        {persona.prompt}
                                    </p>
                                </td>
                                <td className="px-6 py-4 align-top text-center">
                                    <span
                                        className={cn(
                                            "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border",
                                            persona.isDefault
                                                ? "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300 border-gray-200 dark:border-white/10"
                                                : "bg-primary/10 text-primary dark:bg-primary/30 dark:text-white border-primary/20"
                                        )}
                                    >
                                        {persona.isDefault ? "기본" : "사용자 정의"}
                                    </span>
                                </td>
                                <td className="px-6 py-4 align-top text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                        {persona.isDefault ? (
                                            <button
                                                onClick={() => onDuplicate(persona)}
                                                className="size-8 flex items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-white/10 text-gray-400 hover:text-primary dark:hover:text-white transition-colors"
                                                title="복제 및 편집"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">
                                                    content_copy
                                                </span>
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => onEdit(persona)}
                                                className="size-8 flex items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-white/10 text-gray-400 hover:text-primary dark:hover:text-white transition-colors"
                                                title="편집"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">edit</span>
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(persona)}
                                            disabled={persona.isDefault}
                                            className={cn(
                                                "size-8 flex items-center justify-center rounded-md transition-colors",
                                                persona.isDefault
                                                    ? "cursor-not-allowed opacity-50 text-gray-300 dark:text-gray-700"
                                                    : "hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-600"
                                            )}
                                            title={
                                                persona.isDefault
                                                    ? "기본 페르소나는 삭제할 수 없습니다"
                                                    : "삭제"
                                            }
                                        >
                                            <span className="material-symbols-outlined text-[18px]">delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
