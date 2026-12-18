import { LayoutGrid, Search, House } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import { components } from "../data/components";
import { useState } from "react";

export default function Sidebar() {

    const [search, setSearch] = useState("");

    const query = search.trim().toLowerCase();

    const filteredComponents = components.filter((component) =>
        [
            component.name,
            component.description,
            ...component.technologies,
        ].some((value) => value.toLowerCase().includes(query))
    );

    return (
        <div className="flex min-h-full flex-col p-5">
            {/* Branding */}
            <div className="mb-8 flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <LayoutGrid className="size-5" />
                </div>

                <div>
                    <h2 className="font-semibold">UI Components</h2>
                    <p className="text-xs text-secondary">
                        React & Tailwind CSS
                    </p>
                </div>
            </div>

            {/* Search */}
            <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-secondary" />

                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search components..."
                    aria-label="Search components"
                    className="w-full rounded-lg border border-white/10 bg-background py-2.5 pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-secondary focus:border-accent"
                />
            </div>

            {/* Navigation */}
            <nav className="flex-1">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${isActive
                            ? "bg-accent/10 text-accent hover:bg-white/5"
                            : "text-secondary hover:bg-white/5 hover:text-primary"
                        }`
                    }
                >
                    <House className="size-4" />
                    Overview
                </NavLink>

                {/* Components */}
                <div className="mt-8">
                    <h2 className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-secondary">
                        Components
                    </h2>

                    {components.length === 0 ? (
                        <p className="px-3 text-sm text-secondary">
                            Coming soon
                        </p>
                    ) : filteredComponents.length === 0 ? (
                        <p className="px-3 text-sm text-secondary">
                            No components found
                        </p>
                    ) : (
                        <div className="space-y-1">
                            {filteredComponents.map((component) => (
                                <NavLink
                                    key={component.id}
                                    to={component.path}
                                    className={({ isActive }) =>
                                        `block rounded-lg px-3 py-2.5 text-sm transition-colors ${isActive
                                            ? "bg-accent/10 text-accent"
                                            : "text-secondary hover:bg-white/5 hover:text-primary"
                                        }`
                                    }
                                >
                                    {component.name}
                                </NavLink>
                            ))}
                        </div>
                    )}
                </div>
            </nav>

            {/* Footer */}
            <div className="mt-6 border-t border-white/10 pt-5">
                <a
                    href="https://github.com/shukrizoubi/react-tailwind-components"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-secondary transition-colors hover:bg-white/5 hover:text-primary"
                >
                    <FaGithub className="size-5" />
                    GitHub Repository
                </a>
            </div>
        </div>
    );
}