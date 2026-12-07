import { motion } from "framer-motion";
import type { ReactNode } from "react";

const TINTS = {
    blue: {
        pill: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
        bar: "from-blue-500 to-cyan-400",
    },
    cyan: {
        pill: "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
        bar: "from-cyan-500 to-blue-500",
    },
    violet: {
        pill: "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
        bar: "from-violet-500 to-fuchsia-400",
    },
} as const;

export type SectionTint = keyof typeof TINTS;

type SectionShellProps = {
    id: string;
    eyebrow: string;
    title: string;
    description?: string;
    children: ReactNode;
    align?: "left" | "center";
    tint?: SectionTint;
};

export function SectionShell({
    id,
    eyebrow,
    title,
    description,
    children,
    align = "left",
    tint,
}: SectionShellProps) {
    return (
        <section id={id} className="scroll-mt-24 py-20 sm:py-24">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                // amount: 0 (not 0.2) — tall sections (e.g. Projects, ~4700px)
                // can never be 20% visible on laptop/phone viewports, which
                // would leave them permanently invisible. Trigger on first pixel.
                viewport={{ once: true, amount: 0 }}
                transition={{ duration: 0.5 }}
                className={`mx-auto flex max-w-6xl flex-col ${align === "center" ? "items-center text-center" : "items-start text-left"}`}
            >
                <span className={`mb-3 inline-flex items-center rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.28em] shadow-sm ${tint ? TINTS[tint].pill : "border-border/70 bg-background/80 text-muted-foreground"}`}>
                    {eyebrow}
                </span>
                <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {title}
                </h2>
                {tint && <div className={`mt-4 h-1 w-16 rounded-full bg-gradient-to-r ${TINTS[tint].bar}`} aria-hidden="true" />}
                {description ? (
                    <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                        {description}
                    </p>
                ) : null}
                <div className="mt-10 w-full">{children}</div>
            </motion.div>
        </section>
    );
}
