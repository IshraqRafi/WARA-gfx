"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { auditChecks, ndaNote } from "@/content/site";

export default function Audit() {
    return (
        <section id="audit" className="w-full py-24 md:py-32 px-4 md:px-12 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10 md:mb-14">
                    <h2 className="text-3xl md:text-6xl font-bold tracking-tighter text-white">
                        Mobile UX &amp; Speed <span className="text-white/40">Audit Checklist</span>
                    </h2>
                    <p className="font-mono text-xs tracking-widest uppercase text-white/40">Eight checks · a phone is all you need</p>
                </div>

                <ol className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                    {auditChecks.map((c, i) => (
                        <motion.li
                            key={c.title}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: (i % 4) * 0.05, duration: 0.4 }}
                            className="grid gap-3 border-b border-white/10 p-5 last:border-b-0 md:grid-cols-[3rem_1.1fr_1fr_1fr] md:gap-6 md:p-6"
                        >
                            <span className="flex items-center gap-2 md:flex-col md:items-start md:gap-2">
                                <span className="font-mono text-sm text-white/50">{String(i + 1).padStart(2, "0")}</span>
                                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/40 text-cyan-300">
                                    <Check className="h-3 w-3" aria-hidden />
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
                        </motion.li>
                    ))}
                </ol>
                <p className="mt-5 max-w-3xl text-sm text-white/45">{ndaNote}</p>
            </div>
        </section>
    );
}
