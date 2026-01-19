"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Persona } from "@/hooks/usePersonaStore";

interface PersonaDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (persona: Omit<Persona, "id" | "isDefault">) => void;
    initialData?: Persona;
    mode: "create" | "edit";
}

export function PersonaDialog({ open, onOpenChange, onSubmit, initialData, mode }: PersonaDialogProps) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [prompt, setPrompt] = useState("");

    useEffect(() => {
        if (open && initialData) {
            setName(initialData.name);
            setDescription(initialData.description);
            setPrompt(initialData.prompt);
        } else if (open && mode === "create") {
            setName("");
            setDescription("");
            setPrompt("");
        }
    }, [open, initialData, mode]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({ name, description, prompt });
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{mode === "create" ? "Create New Persona" : "Edit Persona"}</DialogTitle>
                    <DialogDescription>
                        {mode === "create"
                            ? "Add a new custom persona to your library."
                            : "Make changes to your custom persona."}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Shakespearean Poet"
                            required
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="description">Short Description</Label>
                        <Input
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="e.g. Old English style"
                            required
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="prompt">System Prompt</Label>
                        <Textarea
                            id="prompt"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g. Rewrite this message in the style of Shakespeare..."
                            className="min-h-[100px]"
                            required
                        />
                        <p className="text-xs text-muted-foreground">This tells the AI how to transform your message.</p>
                    </div>
                    <DialogFooter>
                        <Button type="submit">{mode === "create" ? "Create Persona" : "Save Changes"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
