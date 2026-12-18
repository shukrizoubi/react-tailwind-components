import { Blocks } from "lucide-react";

export default function Starter() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
            <div className="mb-6 flex size-20 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
                <Blocks className="size-10" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
                Ready to Build
            </h1>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-secondary">
                A fresh starting point for building reusable UI components
                with React and Tailwind CSS.
            </p>

            <div className="mt-6 flex items-center gap-2">
                <span className="rounded-full border border-white/10 bg-surface px-4 py-1.5 text-xs text-secondary">
                    React
                </span>

                <span className="rounded-full border border-white/10 bg-surface px-4 py-1.5 text-xs text-secondary">
                    Tailwind CSS
                </span>
            </div>

            <footer className="mt-10 text-xs text-secondary">
                Built by Shukri Alzoubi
            </footer>
        </div>
    );
}