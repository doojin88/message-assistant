"use client";

import { usePersonaStore, Persona } from "@/hooks/usePersonaStore";
import { Button } from "@/components/ui/button";
import { Settings, Download, Upload } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { useRef } from "react";

export function SettingsMenu() {
    const { personas, addPersona } = usePersonaStore();
    const fileInputRef = useRef<HTMLInputElement>(null);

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
            toast.success("Personas exported successfully.");
        } catch (e) {
            console.error(e);
            toast.error("Failed to export personas.");
        }
    };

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
                    // Simple validation
                    if (!p.id || !p.name || !p.prompt) return;

                    // Check if exists
                    const exists = personas.some((existing) => existing.id === p.id);
                    if (!exists) {
                        addPersona(p);
                        addedCount++;
                    }
                });

                toast.success(`Imported ${addedCount} new personas.`);
            } catch (err) {
                console.error(err);
                toast.error("Failed to import: Invalid JSON or format.");
            } finally {
                // Reset input
                if (fileInputRef.current) fileInputRef.current.value = "";
            }
        };
        reader.readAsText(file);
    };

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Settings className="h-5 w-5 text-muted-foreground" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={handleExport}>
                        <Download className="mr-2 h-4 w-4" /> Export Backup
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleImportClick}>
                        <Upload className="mr-2 h-4 w-4" /> Import Backup
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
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
