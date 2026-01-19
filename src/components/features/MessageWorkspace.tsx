"use client";

import { useState } from "react";
import { usePersonaStore } from "@/hooks/usePersonaStore";
import { PersonaGrid } from "./PersonaGrid";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Copy, Sparkles, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { SettingsMenu } from "./SettingsMenu";

export function MessageWorkspace() {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);
    const { selectedPersonaId, personas } = usePersonaStore();

    const handleGenerate = async () => {
        if (!input.trim()) {
            toast.error("Please enter a message first.");
            return;
        }
        if (!selectedPersonaId) {
            toast.error("Please select a persona.");
            return;
        }

        const persona = personas.find(p => p.id === selectedPersonaId);
        if (!persona) return;

        setLoading(true);
        setOutput(""); // Clear previous output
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
                throw new Error(data.error || "Failed to generate message");
            }

            setOutput(data.result);
            toast.success("Message transformed!");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        if (!output) return;
        navigator.clipboard.writeText(output);
        toast.success("Copied to clipboard");
    };



    return (
        <div className="flex w-full max-w-4xl flex-col gap-8">
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold tracking-tight">1. Select Persona</h2>
                    <SettingsMenu />
                </div>
                <PersonaGrid />
            </section>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Input Section */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold tracking-tight">2. Input Draft</h2>
                    <div className="relative">
                        <Textarea
                            placeholder="무슨 말을 전하고 싶으신가요? (예: 내일 회의 늦는다고 말해줘)"
                            className="min-h-[300px] resize-none p-4 text-base focus-visible:ring-2"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            maxLength={2000}
                        />
                        <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">
                            {input.length}/2000
                        </div>
                    </div>
                    <Button
                        className="w-full gap-2"
                        size="lg"
                        onClick={handleGenerate}
                        disabled={loading || !input.trim()}
                    >
                        {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                        Generate Transformation
                    </Button>
                </section>

                {/* Output Section */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold tracking-tight">3. Result</h2>
                        {output && (
                            <Button variant="ghost" size="sm" onClick={handleCopy} className="gap-2">
                                <Copy className="h-4 w-4" />
                                Copy
                            </Button>
                        )}
                    </div>

                    <Card className="relative flex min-h-[300px] flex-col justify-between border-2 border-dashed border-muted bg-muted/30 p-6">
                        {loading ? (
                            <div className="space-y-3">
                                <Skeleton className="h-4 w-[90%]" />
                                <Skeleton className="h-4 w-[80%]" />
                                <Skeleton className="h-4 w-[85%]" />
                            </div>
                        ) : output ? (
                            <div className="whitespace-pre-wrap text-base leading-relaxed text-foreground">
                                {output}
                            </div>
                        ) : (
                            <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground opacity-50">
                                <Sparkles className="mb-2 h-8 w-8" />
                                <p>Select a persona and click generate<br />to see the magic happen.</p>
                            </div>
                        )}
                    </Card>
                </section>
            </div>
        </div>
    );
}
