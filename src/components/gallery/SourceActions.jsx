import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa6";

export default function SourceActions({ component }) {
    const [copyStatus, setCopyStatus] = useState("idle");

    const repositoryUrl =
        "https://github.com/shukrizoubi/react-tailwind-components";

    const branchUrl = `${repositoryUrl}/tree/${component.branch}`;

    const buttonClass =
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/10 bg-surface px-4 py-2.5 text-sm font-medium text-secondary transition-colors hover:border-accent/30 hover:text-primary disabled:cursor-not-allowed disabled:opacity-50";

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(component.source);
            setCopyStatus("copied");
        } catch {
            setCopyStatus("error");
        }
    }

    return (
        <div className="flex flex-wrap gap-3">
            {/* Copy code */}
            <button
                type="button"
                onClick={handleCopy}
                disabled={!component.source}
                className={buttonClass}
            >
                {copyStatus === "copied" ? (
                    <Check className="size-4 text-green-400" />
                ) : (
                    <Copy className="size-4" />
                )}

                <span aria-live="polite">
                    {copyStatus === "copied"
                        ? "Copied!"
                        : copyStatus === "error"
                            ? "Try again"
                            : "Copy Code"}
                </span>
            </button>

            {/* GitHub */}
            <a
                href={branchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass}
            >
                <FaGithub className="size-4" />
                GitHub
            </a>

            {/* YouTube */}
            {component.youtubeUrl && (
                <a
                    href={component.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass}
                >
                    <FaYoutube className="size-4" />
                    YouTube
                </a>
            )}
        </div>
    );
}