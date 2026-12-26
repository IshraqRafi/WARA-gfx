"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, X, Mail, MessageCircle, ArrowDown, RotateCcw } from "lucide-react";
import { auditChecks, ndaNote, site } from "@/content/site";

type Mark = "pass" | "issue" | null;

export const PREFILL_EVENT = "wara:prefill-contact";

function buildMessage(issues: string[]) {
    if (issues.length === 0) {
        return "Hi WARA gfx,\n\nPlease run a free 2-minute audit of my website.\n\nWebsite URL: \n";
    }
    const list = issues.map((t, i) => `${i + 1}. ${t}`).join("\n");
    return `Hi WARA gfx,\n\nI checked my site against your mobile checklist and flagged ${issues.length} issue${issues.length === 1 ? "" : "s"}:\n\n${list}\n\nPlease run a free 2-minute audit.\n\nWebsite URL: \n`;
}

export default function Audit() {
    const [marks, setMarks] = useState<Mark[]>(() => auditChecks.map(() => null));
    const reduce = useReducedMotion();

    const passed = marks.filter((m) => m === "pass").length;
    const flagged = marks.filter((m) => m === "issue").length;
    const rated = passed + flagged;
    const issues = useMemo(() => auditChecks.filter((_, i) => marks[i] === "issue").map((c) => c.title), [marks]);

    const message = buildMessage(issues);
    const subject = issues.length ? `Free 2-Minute Audit · ${issues.length} flagged issue${issues.length === 1 ? "" : "s"}` : "Free 2-Minute Audit";
    const emailHref = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    const waHref = `${site.whatsapp.href}?text=${encodeURIComponent(message)}`;

    const toggle = (i: number, value: Exclude<Mark, null>) =>
        setMarks((prev) => prev.map((m, j) => (j === i ? (m === value ? null : value) : m)));

    const prefill = () => {
        window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { message } }));
        const target = document.getElementById("contact-form") ?? document.getElementById("contact");
        target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        window.setTimeout(() => {
            const ta = document.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
            ta?.focus({ preventScroll: true });
        }, reduce ? 50 : 800);
    };

    return (
        <section id="audit" className="w-full py-24 md:py-32 px-4 md:px-12 relative z-10">
            <div className="max-w-7xl mx-auto md:pr-10 lg:pr-12">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-8 md:mb-10">
                    <h2 className="text-3xl md:text-6xl font-bold tracking-tighter text-white">
                        Mobile UX &amp; Speed <span className="text-white/40">Audit Checklist</span>
                    </h2>
                    <p className="font-mono text-xs tracking-widest uppercase text-white/40">Eight checks · mark each on your phone</p>
                </div>

                {/* live score bar */}
                <div className="mb-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 md:px-5" data-audit-score>
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm md:text-base font-medium text-white" aria-live="polite" data-audit-score-text>
                            {passed}/8 passed <span className="text-white/30">·</span> <span className={flagged ? "text-white" : "text-white/70"}>{flagged} issue{flagged === 1 ? "" : "s"} flagged</span>
                        </p>
                        {rated > 0 && (
                            <button
                                type="button"
                                onClick={() => setMarks(auditChecks.map(() => null))}
                                data-audit-reset
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white/60 hover:border-white/40 hover:text-white transition-colors"
                            >
                                <RotateCcw className="h-3 w-3" /> Reset
                            </button>
                        )}
                    </div>
                    <div className="mt-2.5 flex h-1.5 w-full overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={8} aria-valuenow={rated} aria-label="Checks rated">
                        <span className="h-full bg-cyan-400 transition-[width] duration-500 ease-out" style={{ width: `${(passed / 8) * 100}%` }} data-audit-bar-pass />
                        <span className="h-full bg-white/45 transition-[width] duration-500 ease-out" style={{ width: `${(flagged / 8) * 100}%` }} data-audit-bar-issue />
                    </div>
                </div>

                <ol className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                    {auditChecks.map((c, i) => {
                        const m = marks[i];
                        return (
                            <motion.li
                                key={c.title}
                                initial={reduce ? false : { opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ delay: (i % 4) * 0.05, duration: 0.4 }}
                                data-audit-item={i}
                                data-mark={m ?? "none"}
                                className={`grid gap-3 border-b border-white/10 p-5 last:border-b-0 md:grid-cols-[3rem_1.1fr_1fr_1fr_auto] md:items-start md:gap-6 md:p-6 transition-colors ${m === "issue" ? "bg-white/[0.04]" : ""}`}
                            >
                                <span className="flex items-center gap-2 md:flex-col md:items-start md:gap-2">
                                    <span className="font-mono text-sm text-white/50">{String(i + 1).padStart(2, "0")}</span>
                                    <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${m === "pass" ? "border-cyan-400 bg-cyan-400 text-black" : m === "issue" ? "border-white/60 bg-white/10 text-white" : "border-cyan-400/40 text-cyan-300"}`}>
                                        {m === "issue" ? <X className="h-3 w-3" aria-hidden /> : <Check className="h-3 w-3" aria-hidden />}
                                    </span>
                                </span>
                                <h3 className="text-lg md:text-xl font-semibold tracking-tight text-white">{c.title}</h3>
                                <p className="text-sm md:text-[15px] leading-relaxed text-white/65">
                                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-cyan-400/80">Why it costs leads</span>
                                    {c.why}
                                </p>
                                <p className="text-sm md:text-[15px] leading-relaxed text-white/65">
                                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-white/40">How to check in 15 seconds</span>
                                    {c.check}
                                </p>
                                <div className="flex gap-1.5 md:flex-col" role="group" aria-label={`Rate: ${c.title}`}>
                                    <button
                                        type="button"
                                        aria-pressed={m === "pass"}
                                        data-audit-pass
                                        onClick={() => toggle(i, "pass")}
                                        className={`inline-flex h-8 items-center justify-center gap-1 rounded-md border px-3 text-xs font-medium transition-colors ${m === "pass" ? "border-cyan-400 bg-cyan-400 text-black" : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"}`}
                                    >
                                        <Check className="h-3 w-3" /> Pass
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={m === "issue"}
                                        data-audit-issue
                                        onClick={() => toggle(i, "issue")}
                                        className={`inline-flex h-8 items-center justify-center gap-1 rounded-md border px-3 text-xs font-medium transition-colors ${m === "issue" ? "border-white bg-white text-black" : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"}`}
                                    >
                                        <X className="h-3 w-3" /> Issue
                                    </button>
                                </div>
                            </motion.li>
                        );
                    })}
                </ol>

                {/* dynamic CTA */}
                <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:flex-row md:items-center md:justify-between md:p-6" data-audit-cta>
                    <div>
                        <p className="text-lg md:text-xl font-semibold tracking-tight text-white">Send my flagged issues for a free 2-minute audit</p>
                        <p className="mt-1 text-sm text-white/55" data-audit-cta-summary>
                            {flagged > 0 ? `${flagged} flagged: ${issues.join(" · ")}` : "No issues flagged yet. We'll check all eight for you."}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <a href={emailHref} data-audit-email className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-black hover:bg-white/85 transition-colors">
                            <Mail className="h-4 w-4" /> Email
                        </a>
                        <a href={waHref} target="_blank" rel="noopener noreferrer" data-audit-whatsapp className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium text-white hover:border-white/50 transition-colors">
                            <MessageCircle className="h-4 w-4" /> WhatsApp
                        </a>
                        <button type="button" onClick={prefill} data-audit-prefill className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-medium text-white hover:border-white/50 transition-colors">
                            <ArrowDown className="h-4 w-4" /> Prefill contact form
                        </button>
                    </div>
                </div>

                <p className="mt-5 max-w-3xl text-sm text-white/45">{ndaNote}</p>
            </div>
        </section>
    );
}
