"use client";

import { usePersonaStore } from "@/hooks/usePersonaStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, Star, User, Briefcase, Smile, MessageCircle, FileText, Plus, Pencil, Trash2, MoreHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { PersonaDialog } from "./PersonaDialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { Persona } from "@/hooks/usePersonaStore";

// Helper to map icons to default personas (simple static mapping based on ID or name)
const getIcon = (name: string) => {
    if (name.includes("Business")) return <Briefcase className="h-5 w-5" />;
    if (name.includes("Friendly")) return <Smile className="h-5 w-5" />;
    if (name.includes("SNS")) return <MessageCircle className="h-5 w-5" />;
    if (name.includes("Polite")) return <User className="h-5 w-5" />;
    if (name.includes("Report")) return <FileText className="h-5 w-5" />;
    return <Star className="h-5 w-5" />;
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
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {personas.map((persona) => {
                    const isSelected = selectedPersonaId === persona.id;
                    return (
                        <Card
                            key={persona.id}
                            className={cn(
                                "group relative cursor-pointer transition-all hover:border-primary/50",
                                isSelected
                                    ? "border-primary bg-accent/20 ring-1 ring-primary"
                                    : "border-border bg-card"
                            )}
                            onClick={() => setSelectedPersonaId(persona.id)}
                        >
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-base font-medium">
                                    <div className="flex items-center gap-2">
                                        {getIcon(persona.name)}
                                        {persona.name}
                                    </div>
                                </CardTitle>
                                {/* Actions for Custom Personas */}
                                {!persona.isDefault && (
                                    <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={(e) => openEdit(e, persona)}>
                                                    <Pencil className="mr-2 h-4 w-4" /> Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={(e) => handleDelete(e, persona.id)} className="text-destructive focus:text-destructive">
                                                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                )}
                                {isSelected && persona.isDefault && <Check className="h-4 w-4 text-primary" />}
                            </CardHeader>
                            <CardContent>
                                <p className="text-xs text-muted-foreground">
                                    {persona.description}
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}

                {/* Add New Persona Card */}
                <Card
                    className="flex cursor-pointer flex-col items-center justify-center border-dashed border-muted-foreground/30 bg-muted/10 hover:border-primary/50 hover:bg-muted/20"
                    onClick={() => {
                        setEditingPersona(undefined);
                        setDialogMode("create");
                        setIsDialogOpen(true);
                    }}
                >
                    <div className="flex flex-col items-center gap-2 py-6 text-muted-foreground">
                        <Plus className="h-8 w-8" />
                        <span className="font-medium">Create New Persona</span>
                    </div>
                </Card>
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
