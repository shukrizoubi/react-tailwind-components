import { Blocks } from "lucide-react";

export default function Home() {
    return (
        <div className="mx-auto max-w-6xl">
            {/* Page header */}
            <header className="mb-8">
                <span className="text-sm font-medium text-accent">
                    Overview
                </span>

                <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                    Build something great.
                </h1>

                <p className="mt-3 text-secondary">
                    Explore reusable UI components built with React
                    and Tailwind CSS.
                </p>
            </header>

            {/* Empty state */}
            <section className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-white/10 bg-surface p-8 text-center">
                <div className="mb-5 flex size-16 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Blocks className="size-8" />
                </div>

                <h2 className="text-xl font-semibold">
                    Components coming soon
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-secondary">
                    A growing collection of reusable, responsive
                    and customizable UI components.
                </p>

                <span className="mt-5 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
                    React & Tailwind CSS
                </span>
            </section>

            {/* Footer */}
            <footer className="mt-8 text-center text-sm text-secondary">
                Built by{" "}
                <span className="font-medium text-primary">
                    Shukri Alzoubi
                </span>
            </footer>
        </div>
    );
}