import { useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background">
            {/* Mobile header */}
            <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-white/10 bg-surface px-5 md:hidden">
                <span className="text-lg font-semibold">
                    UI Components
                </span>

                <button
                    type="button"
                    onClick={() => setSidebarOpen((open) => !open)}
                    aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
                    aria-expanded={sidebarOpen}
                    aria-controls="app-sidebar"
                    className="cursor-pointer rounded-lg p-2 text-secondary transition-colors hover:bg-white/5 hover:text-primary"
                >
                    {sidebarOpen ? (
                        <X className="size-6" />
                    ) : (
                        <Menu className="size-6" />
                    )}
                </button>
            </header>

            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-x-0 bottom-0 top-16 z-30 bg-black/50 md:hidden"
                />
            )}

            {/* Sidebar container */}
            {/* Sidebar container */}
            <aside
                id="app-sidebar"
                className={`fixed bottom-0 left-0 top-16 z-40 w-64 overflow-y-auto border-r border-white/10 bg-surface transition-transform duration-300 md:top-0 md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <Sidebar />
            </aside>

            {/* Main content */}
            <main className="min-h-[calc(100dvh-4rem)] p-6 md:ml-64 md:min-h-screen md:p-10">
                <Outlet />
            </main>
        </div>
    );
}