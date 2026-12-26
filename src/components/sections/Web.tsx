"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { demos, showcase, app } from "@/content/site";

export default function Web() {
    return (
        <section id="web" className="w-full py-24 md:py-32 px-4 md:px-12 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10 md:mb-14">
                    <h2 className="text-3xl md:text-6xl font-bold tracking-tighter text-white">
                        Websites <span className="text-white/40">&amp; Apps</span>
                    </h2>
                    <p className="font-mono text-xs tracking-widest uppercase text-white/40">Prototypes · open any card to try it</p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                    {demos.map((d, i) => (
                        <motion.li
                            key={d.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
                        >
                            <a
                                href={d.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/25 transition-colors"
                            >
                                <span className="relative block aspect-[16/10] overflow-hidden bg-black">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={d.thumb}
                                        alt={d.alt}
                                        width={1000}
                                        height={625}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover opacity-85 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                                    />
                                    <span className="absolute right-3 top-3 rounded-full border border-cyan-400/30 bg-black/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-300 backdrop-blur">
                                        Prototype
                                    </span>
                                </span>
                                <span className="block p-5">
                                    <span className="flex items-center justify-between gap-3">
                                        <span className="text-lg md:text-xl font-semibold tracking-tight text-white">{d.name}</span>
                                        <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                                    </span>
                                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-widest text-white/40">Prototype · 3D Venue Preview</span>
                                    <span className="mt-2 block text-sm text-white/60">{d.body}</span>
                                </span>
                            </a>
                        </motion.li>
                    ))}

                    <motion.li
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ delay: 0.16, duration: 0.5 }}
                    >
                        <a
                            href={showcase.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/25 transition-colors"
                        >
                            <span className="flex aspect-[16/10] items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(6,182,212,0.12),transparent_65%)]">
                                <span className="text-center text-2xl md:text-3xl font-semibold tracking-tight text-white/90">
                                    All five,<br /><span className="text-white/40">one page</span>
                                </span>
                            </span>
                            <span className="block p-5">
                                <span className="flex items-center justify-between gap-3">
                                    <span className="text-lg md:text-xl font-semibold tracking-tight text-white">{showcase.name}</span>
                                    <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                                </span>
                                <span className="mt-1 block font-mono text-[11px] uppercase tracking-widest text-white/40">Showcase · Prototypes</span>
                                <span className="mt-2 block text-sm text-white/60">{showcase.body}</span>
                            </span>
                        </a>
                    </motion.li>
                </ul>

                <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:flex-row md:items-center md:justify-between md:p-8">
                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-400/80">Internal Mobile App · {app.stack}</p>
                        <p className="mt-2 text-2xl font-semibold tracking-tight text-white">{app.name} <span className="text-white/40">— the app</span></p>
                        <p className="mt-2 max-w-2xl text-sm md:text-base text-white/60">{app.line}</p>
                    </div>
                    <a href={app.href} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:border-white/50 transition-colors">
                        <Github className="w-4 h-4" /> View on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
