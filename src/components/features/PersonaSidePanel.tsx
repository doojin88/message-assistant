"use client";

import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Persona, usePersonaStore } from "@/hooks/usePersonaStore";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface PersonaSidePanelProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingPersona?: Persona;
}

const ICON_OPTIONS = [
    "face",
    "psychology",
    "work",
    "palette",
    "campaign",
    "bolt",
    "business_center",
    "sentiment_satisfied",
    "forum",
    "diversity_1",
    "summarize",
];

const COLOR_OPTIONS = [
    { name: "slate", value: "#475569" },
    { name: "blue", value: "#3b82f6" },
    { name: "green", value: "#22c55e" },
    { name: "purple", value: "#a855f7" },
    { name: "rose", value: "#f43f5e" },
];

export function PersonaSidePanel({ open, onOpenChange, editingPersona }: PersonaSidePanelProps) {
    const { addPersona, updatePersona } = usePersonaStore();
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [prompt, setPrompt] = useState("");
    const [selectedIcon, setSelectedIcon] = useState("face");
    const [selectedColor, setSelectedColor] = useState("#475569");

    useEffect(() => {
        if (open && editingPersona) {
            setName(editingPersona.name);
            setDescription(editingPersona.description);
            setPrompt(editingPersona.prompt);
        } else if (open) {
            setName("");
            setDescription("");
            setPrompt("");
            setSelectedIcon("face");
            setSelectedColor("#475569");
        }
    }, [open, editingPersona]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim() || !prompt.trim()) {
            toast.error("이름과 시스템 프롬프트는 필수입니다.");
            return;
        }

        if (editingPersona) {
            updatePersona(editingPersona.id, {
                name,
                description,
                prompt,
            });
            toast.success("페르소나가 업데이트되었습니다.");
        } else {
            const newPersona: Persona = {
                id: crypto.randomUUID(),
                name,
                description,
                prompt,
                isDefault: false,
            };
            addPersona(newPersona);
            toast.success("새 페르소나가 추가되었습니다.");
        }

        onOpenChange(false);
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-screen max-w-md overflow-y-auto">
                <SheetHeader>
                    <SheetTitle className="text-xl font-bold text-text-main dark:text-white">
                        {editingPersona ? "페르소나 편집" : "새 페르소나"}
                    </SheetTitle>
                </SheetHeader>

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="persona-name" className="block text-sm font-bold text-gray-700 dark:text-gray-200">
                            페르소나 이름 <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="persona-name"
                            name="persona-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="예: 외교관"
                            className="block w-full rounded-md border-0 py-2.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary dark:bg-white/5 dark:ring-white/10 dark:text-white sm:text-sm sm:leading-6"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label className="block text-sm font-bold text-gray-700 dark:text-gray-200">아이콘</Label>
                        <div className="grid grid-cols-6 gap-2">
                            {ICON_OPTIONS.map((icon) => (
                                <button
                                    key={icon}
                                    type="button"
                                    onClick={() => setSelectedIcon(icon)}
                                    className={cn(
                                        "aspect-square flex items-center justify-center rounded-md ring-2 ring-offset-2 dark:ring-offset-surface-dark transition-all",
                                        selectedIcon === icon
                                            ? "bg-primary text-white ring-primary"
                                            : "border border-gray-200 dark:border-white/10 text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 dark:text-gray-400 ring-transparent"
                                    )}
                                >
                                    <span className="material-symbols-outlined text-lg">{icon}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="block text-sm font-bold text-gray-700 dark:text-gray-200">강조 색상</Label>
                        <div className="flex gap-3">
                            {COLOR_OPTIONS.map((color) => (
                                <label key={color.name} className="cursor-pointer">
                                    <input
                                        type="radio"
                                        name="color"
                                        value={color.value}
                                        checked={selectedColor === color.value}
                                        onChange={() => setSelectedColor(color.value)}
                                        className="peer sr-only"
                                    />
                                    <div
                                        className={cn(
                                            "size-6 rounded-full ring-2 ring-transparent ring-offset-2 dark:ring-offset-surface-dark transition-all",
                                            selectedColor === color.value ? `ring-[${color.value}]` : ""
                                        )}
                                        style={{ backgroundColor: color.value }}
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2 flex-1 flex flex-col">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="system-prompt" className="block text-sm font-bold text-gray-700 dark:text-gray-200">
                                시스템 프롬프트 <span className="text-red-500">*</span>
                            </Label>
                            <span className="text-xs text-gray-400">마크다운 지원</span>
                        </div>
                        <Textarea
                            id="system-prompt"
                            name="system-prompt"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="당신은 전문 카피라이터입니다. 당신의 목표는 메시지를 다음과 같이 변환하는 것입니다..."
                            className="block w-full flex-1 rounded-md border-0 py-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary dark:bg-white/5 dark:ring-white/10 dark:text-white sm:text-sm sm:leading-6 resize-none"
                            rows={10}
                            required
                        />
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            어조, 어휘, 문장 길이 및 형식에 대해 구체적으로 작성하세요.
                        </p>
                    </div>

                    <div className="flex shrink-0 justify-end pt-6 gap-3 border-t border-gray-100 dark:border-white/5 mt-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            className="rounded-md bg-white dark:bg-transparent px-3 py-2 text-sm font-semibold text-gray-900 dark:text-gray-300 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-600 hover:bg-gray-50 dark:hover:bg-white/5"
                        >
                            취소
                        </Button>
                        <Button
                            type="submit"
                            className="inline-flex justify-center rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                            페르소나 저장
                        </Button>
                    </div>
                </form>
            </SheetContent>
        </Sheet>
    );
}
