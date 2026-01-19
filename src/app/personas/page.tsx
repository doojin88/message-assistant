"use client";

import { useState, useMemo, useRef } from "react";
import { usePersonaStore, Persona } from "@/hooks/usePersonaStore";
import { Header } from "@/components/features/Header";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { PersonaTable } from "@/components/features/PersonaTable";
import { PersonaSidePanel } from "@/components/features/PersonaSidePanel";

export default function PersonasPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [filterType, setFilterType] = useState<"all" | "default" | "custom">("all");
    const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
    const [editingPersona, setEditingPersona] = useState<Persona | undefined>(undefined);

    const { personas } = usePersonaStore();

    const filteredPersonas = useMemo(() => {
        return personas.filter((persona) => {
            const matchesSearch =
                persona.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                persona.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                persona.prompt.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesFilter =
                filterType === "all" ||
                (filterType === "default" && persona.isDefault) ||
                (filterType === "custom" && !persona.isDefault);

            return matchesSearch && matchesFilter;
        });
    }, [personas, searchQuery, filterType]);

    const handleCreateNew = () => {
        setEditingPersona(undefined);
        setIsSidePanelOpen(true);
    };

    const handleEdit = (persona: Persona) => {
        setEditingPersona(persona);
        setIsSidePanelOpen(true);
    };

    const handleDuplicate = (persona: Persona) => {
        const duplicated: Persona = {
            ...persona,
            id: crypto.randomUUID(),
            name: `${persona.name} (복사본)`,
            isDefault: false,
        };
        usePersonaStore.getState().addPersona(duplicated);
    };

    return (
        <>
            <Header />
            <main className="flex-1 w-full max-w-[1024px] mx-auto px-6 py-10 lg:px-12 flex flex-col gap-8 relative">
                <div className="flex flex-wrap justify-between items-end gap-4 animate-fade-in-up">
                    <div className="flex flex-col gap-2 max-w-2xl">
                        <h1 className="text-4xl font-extrabold tracking-tight text-text-main dark:text-white">
                            페르소나 라이브러리
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                            메시지 변환에 사용할 목소리와 스타일을 정의하세요. 브랜드나 개인의 톤에 맞는 맞춤형 페르소나를 만들 수 있습니다.
                        </p>
                    </div>
                    <button
                        onClick={handleCreateNew}
                        className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all active:scale-95 group"
                    >
                        <span className="material-symbols-outlined text-[20px] group-hover:rotate-90 transition-transform">
                            add
                        </span>
                        <span className="text-sm font-bold">새 페르소나 추가</span>
                    </button>
                </div>

                <div className="flex items-center gap-3 pb-2 border-b border-border-light dark:border-border-dark">
                    <div className="relative flex-1 max-w-sm">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">
                            search
                        </span>
                        <input
                            className="w-full bg-transparent border-none pl-9 py-2 text-sm focus:ring-0 placeholder:text-gray-400 text-text-main dark:text-white"
                            placeholder="페르소나 검색..."
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 ml-auto">
                        <button
                            onClick={() => setFilterType("all")}
                            className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                                filterType === "all"
                                    ? "bg-primary/10 text-primary dark:bg-primary/30 dark:text-white border border-transparent"
                                    : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5"
                            }`}
                        >
                            전체
                        </button>
                        <button
                            onClick={() => setFilterType("default")}
                            className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                                filterType === "default"
                                    ? "bg-primary/10 text-primary dark:bg-primary/30 dark:text-white border border-transparent"
                                    : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5"
                            }`}
                        >
                            기본
                        </button>
                        <button
                            onClick={() => setFilterType("custom")}
                            className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                                filterType === "custom"
                                    ? "bg-primary/10 text-primary dark:bg-primary/30 dark:text-white border border-transparent"
                                    : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5"
                            }`}
                        >
                            사용자 정의
                        </button>
                    </div>
                </div>

                <PersonaTable
                    personas={filteredPersonas}
                    onEdit={handleEdit}
                    onDuplicate={handleDuplicate}
                />

                <div className="flex flex-col items-center pt-8 border-t border-border-light dark:border-border-dark gap-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">데이터 관리</h4>
                    <div className="flex gap-4">
                        <JsonImportButton />
                        <JsonExportButton />
                    </div>
                </div>

                <PersonaSidePanel
                    open={isSidePanelOpen}
                    onOpenChange={setIsSidePanelOpen}
                    editingPersona={editingPersona}
                />
            </main>
            <Toaster />
        </>
    );
}

function JsonImportButton() {
    const { personas, addPersona } = usePersonaStore();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const text = event.target?.result as string;
                const imported = JSON.parse(text) as Persona[];

                if (!Array.isArray(imported)) {
                    throw new Error("Invalid format: Root must be an array.");
                }

                let addedCount = 0;
                imported.forEach((p) => {
                    if (!p.id || !p.name || !p.prompt) return;
                    const exists = personas.some((existing) => existing.id === p.id);
                    if (!exists) {
                        addPersona(p);
                        addedCount++;
                    }
                });

                toast.success(`${addedCount}개의 새 페르소나가 가져와졌습니다.`);
            } catch (err) {
                console.error(err);
                toast.error("가져오기 실패: 잘못된 JSON 형식입니다.");
            } finally {
                if (fileInputRef.current) fileInputRef.current.value = "";
            }
        };
        reader.readAsText(file);
    };

    return (
        <>
            <button
                onClick={handleImportClick}
                className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5"
            >
                <span className="material-symbols-outlined text-[18px]">file_upload</span>
                JSON 불러오기
            </button>
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept=".json"
                onChange={handleFileChange}
            />
        </>
    );
}

function JsonExportButton() {
    const { personas } = usePersonaStore();

    const handleExport = () => {
        try {
            const dataStr = JSON.stringify(personas, null, 2);
            const blob = new Blob([dataStr], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `personas-${new Date().toISOString().slice(0, 10)}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            toast.success("페르소나가 성공적으로 내보내졌습니다.");
        } catch (e) {
            console.error(e);
            toast.error("내보내기 실패했습니다.");
        }
    };

    return (
        <button
            onClick={handleExport}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5"
        >
            <span className="material-symbols-outlined text-[18px]">file_download</span>
            JSON 내보내기
        </button>
    );
}
