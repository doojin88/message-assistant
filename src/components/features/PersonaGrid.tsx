"use client";

import { usePersonaStore } from "@/hooks/usePersonaStore";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { PersonaDialog } from "./PersonaDialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { Persona } from "@/hooks/usePersonaStore";

const getIconName = (name: string): string => {
    if (name.includes("Business")) return "business_center";
    if (name.includes("Friendly")) return "sentiment_satisfied";
    if (name.includes("SNS")) return "forum";
    if (name.includes("Polite")) return "diversity_1";
    if (name.includes("Report") || name.includes("Concise")) return "summarize";
    return "style";
};

const getDisplayName = (name: string): string => {
    if (name.includes("Business")) return "비즈니스 격식";
    if (name.includes("Friendly")) return "친근한 대화";
    if (name.includes("SNS")) return "SNS 캐주얼";
    if (name.includes("Polite")) return "정중한 존댓말";
    if (name.includes("Report") || name.includes("Concise")) return "요약 보고";
    return name;
};

const getDisplayDescription = (name: string, description: string): string => {
    if (name.includes("Business")) return "전문적이고 세련됨";
    if (name.includes("Friendly")) return "따뜻하고 편안함";
    if (name.includes("SNS")) return "짧고 매력적임";
    if (name.includes("Polite")) return "존중과 예의";
    if (name.includes("Report") || name.includes("Concise")) return "직설적이고 사실 기반";
    return description;
};

export function PersonaGrid() {
    // Fix hydration mismatch by mounting locally
    const [mounted, setMounted] = useState(false);
    const { personas, selectedPersonaId, setSelectedPersonaId, addPersona, updatePersona, deletePersona } = usePersonaStore();

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
    const [editingPersona, setEditingPersona] = useState<Persona | undefined>(undefined);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map(i => <div key={i} className="h-24 rounded-lg bg-gray-100" />)}
        </div>;
    }

    const handleCreate = (data: Omit<Persona, "id" | "isDefault">) => {
        const newPersona: Persona = {
            ...data,
            id: crypto.randomUUID(),
            isDefault: false,
        };
        addPersona(newPersona);
        toast.success("Persona created!");
    };

    const handleUpdate = (data: Omit<Persona, "id" | "isDefault">) => {
        if (!editingPersona) return;
        updatePersona(editingPersona.id, data);
        toast.success("Persona updated!");
        setEditingPersona(undefined);
    };

    const handleDelete = (e: React.MouseEvent, id: string) => {
        e.stopPropagation(); // Prevent card selection
        if (confirm("Are you sure you want to delete this persona?")) {
            deletePersona(id);
            if (selectedPersonaId === id) {
                setSelectedPersonaId(personas[0].id);
            }
            toast.success("Persona deleted.");
        }
    };

    const openEdit = (e: React.MouseEvent, persona: Persona) => {
        e.stopPropagation();
        setEditingPersona(persona);
        setDialogMode("edit");
        setIsDialogOpen(true);
    };

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {personas.map((persona) => {
                    const isSelected = selectedPersonaId === persona.id;
                    const iconName = getIconName(persona.name);
                    const displayName = getDisplayName(persona.name);
                    const displayDescription = getDisplayDescription(persona.name, persona.description);

                    return (
                        <button
                            key={persona.id}
                            onClick={() => setSelectedPersonaId(persona.id)}
                            className={cn(
                                "relative flex flex-col gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md text-left group",
                                isSelected
                                    ? "border-2 border-primary bg-primary/5 dark:bg-primary/20"
                                    : "border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-primary/50"
                            )}
                        >
                            {isSelected ? (
                                <div className="absolute top-3 right-3 text-primary opacity-100">
                                    <span className="material-symbols-outlined icon-filled text-xl">check_circle</span>
                                </div>
                            ) : (
                                <div className="absolute top-3 right-3 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="size-4 rounded-full border border-gray-300"></div>
                                </div>
                            )}
                            {!persona.isDefault && (
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-6 w-6 text-muted-foreground hover:text-foreground"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <span className="material-symbols-outlined text-sm">more_vert</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                                            <DropdownMenuItem onClick={(e) => openEdit(e, persona)}>
                                                <span className="material-symbols-outlined mr-2 text-sm">edit</span>
                                                수정
                                            </DropdownMenuItem>
                                            <DropdownMenuItem
                                                onClick={(e) => handleDelete(e, persona.id)}
                                                className="text-destructive focus:text-destructive"
                                            >
                                                <span className="material-symbols-outlined mr-2 text-sm">delete</span>
                                                삭제
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            )}
                            <div
                                className={cn(
                                    "size-10 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform",
                                    isSelected
                                        ? "bg-white dark:bg-surface-dark text-primary"
                                        : "bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 group-hover:text-primary transition-colors"
                                )}
                            >
                                <span className="material-symbols-outlined">{iconName}</span>
                            </div>
                            <div>
                                <p
                                    className={cn(
                                        "text-sm font-bold leading-tight mb-1",
                                        isSelected
                                            ? "text-primary dark:text-white"
                                            : "text-text-main dark:text-gray-200"
                                    )}
                                >
                                    {displayName}
                                </p>
                                <p className="text-text-muted dark:text-gray-400 text-xs leading-snug">
                                    {displayDescription}
                                </p>
                            </div>
                        </button>
                    );
                })}

                {/* Add New Persona Card */}
                <button
                    onClick={() => {
                        setEditingPersona(undefined);
                        setDialogMode("create");
                        setIsDialogOpen(true);
                    }}
                    className="relative flex flex-col gap-3 p-4 rounded-xl border border-dashed border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark cursor-pointer transition-all duration-200 hover:border-primary/50 hover:shadow-md text-left group items-center justify-center min-h-[140px]"
                >
                    <div className="size-10 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300">
                        <span className="material-symbols-outlined">add</span>
                    </div>
                    <div className="text-center">
                        <p className="text-text-main dark:text-gray-200 text-sm font-bold leading-tight">
                            새 페르소나
                        </p>
                    </div>
                </button>
            </div>

            <PersonaDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                mode={dialogMode}
                initialData={editingPersona}
                onSubmit={dialogMode === "create" ? handleCreate : handleUpdate}
            />
        </>
    );
}
