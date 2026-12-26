"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { clients } from "@/content/site";

export default function Work() {
    return (
        <section id="work" className="w-full py-24 md:py-32 px-4 md:px-12 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10 md:mb-14">
                    <h2 className="text-3xl md:text-6xl font-bold tracking-tighter text-white">
                        Video &amp; Content <span className="text-white/40">clients</span>
                    </h2>
                    <p className="font-mono text-xs tracking-widest uppercase text-white/40">Five clients · editing &amp; production</p>
                </div>

                <ol className="border-t border-white/10">
                    {clients.map((c, i) => {
                        const inner = (
                            <>
                                <span className="font-mono text-xs text-white/35 pt-2 md:pt-3">{String(i + 1).padStart(2, "0")}</span>
                                <span className="min-w-0">
                                    <span className="block text-2xl md:text-4xl font-semibold tracking-tight text-white group-hover:text-cyan-300 transition-colors">{c.name}</span>
                                    <span className="mt-1 block text-sm md:text-base text-white/50">{c.descriptor}</span>
                                </span>
                                <span className="hidden md:block font-mono text-xs uppercase tracking-widest text-white/40 pt-3">{c.format}</span>
                                <span className="flex items-center justify-end pt-2 md:pt-3 text-white/40 group-hover:text-white transition-colors">
                                    {c.href ? <ArrowUpRight className="w-5 h-5" /> : null}
                                </span>
                            </>
                        );
                        const cls = "group grid grid-cols-[2rem_1fr_auto] md:grid-cols-[3rem_1fr_12rem_2rem] gap-x-3 md:gap-x-6 py-5 md:py-7 border-b border-white/10";
                        return (
                            <motion.li
                                key={c.name}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ delay: i * 0.05, duration: 0.45 }}
                            >
                                {c.href ? (
                                    <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${c.name} (${c.linkLabel})`}>
                                        {inner}
                                    </a>
                                ) : (
                                    <div className={cls}>{inner}</div>
                                )}
                            </motion.li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
