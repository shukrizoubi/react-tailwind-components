import { Box } from "lucide-react";
import { useParams, Navigate } from "react-router-dom";
import { components } from "../data/components";
import SourceActions from "../components/gallery/SourceActions";

export default function ComponentPreview() {
    const { componentId } = useParams();

    const component = components.find(
        (item) => item.id === componentId
    );

    if (!component) {
        return <Navigate to="/" replace />;
    }

    const Preview = component.preview;

    return (
        <div className="mx-auto max-w-6xl">
            {/* Page header */}
            <header className="mb-8">
                <p className="text-sm font-medium text-accent">
                    Components / {component.name}
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                    {component.name}
                </h1>

                <p className="mt-3 text-secondary">
                    {component.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                    {component.technologies.map((technology) => (
                        <span
                            key={technology}
                            className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                        >
                            {technology}
                        </span>
                    ))}
                </div>
            </header>

            {/* Source code actions */}
            <div className="mb-6">
                <SourceActions
                    key={component.id}
                    component={component}
                />
            </div>

            {/* Component preview */}
            <section className="rounded-xl border border-white/10 bg-surface">
                <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                    <Box className="size-4 text-accent" />

                    <h2 className="text-sm font-medium">
                        Preview
                    </h2>
                </div>

                <div className="min-h-80 p-6">
                    {Preview ? (
                        <Preview />
                    ) : (
                        <p className="text-sm text-secondary">
                            Preview coming soon
                        </p>
                    )}
                </div>
            </section>
        </div>
    );
}