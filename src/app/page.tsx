import { MessageWorkspace } from "@/components/features/MessageWorkspace";
import { Toaster } from "@/components/ui/sonner";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center p-6 md:p-12 lg:p-24">
            <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm">
                <header className="mb-12 flex flex-col items-center text-center">
                    <h1 className="mb-2 text-4xl font-extrabold tracking-tight lg:text-5xl">
                        Message Assistant
                    </h1>
                    <p className="text-muted-foreground">
                        Transform your rough thoughts into polished, context-perfect messages instantly.
                    </p>
                </header>

                <div className="flex justify-center">
                    <MessageWorkspace />
                </div>
            </div>
            <Toaster />
        </main>
    );
}
