"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { videoServices, webServices, sampleLink, type Service } from "@/content/site";

function ServiceCard({ s, no, index }: { s: Service; no: string; index: number }) {
    return (
        <motion.li
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: index * 0.08, duration: 0.5 }}
            className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-7 hover:border-white/20 transition-colors"
        >
            <span className="font-mono text-xs tracking-widest text-cyan-400/80">{no}</span>
            <h4 className="text-xl md:text-2xl font-semibold tracking-tight text-white">{s.title}</h4>
            <p className="text-sm md:text-base text-white/60 leading-relaxed">{s.body}</p>
            <p className="mt-auto pt-2 font-mono text-[11px] uppercase tracking-widest text-white/35">{s.out}</p>
        </motion.li>
    );
}

export default function Services() {
    return (
        <section id="services" className="w-full py-24 md:py-32 px-4 md:px-12 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-14 md:mb-20">
                    <h2 className="text-3xl md:text-6xl font-bold tracking-tighter text-white">
                        Two pillars, <span className="text-white/40">one studio</span>
                    </h2>
                    <p className="font-mono text-xs tracking-widest uppercase text-white/40">A · Video &amp; Content &nbsp;·&nbsp; B · Websites &amp; Apps</p>
                </div>

                {/* Pillar A */}
                <div className="mb-6 flex items-baseline gap-4">
                    <span className="font-mono text-sm text-cyan-400/80">A</span>
                    <h3 className="text-2xl md:text-4xl font-semibold tracking-tight text-white">Video &amp; Content</h3>
                </div>
                <ol className="grid gap-4 md:grid-cols-3">
                    {videoServices.map((s, i) => (
                        <ServiceCard key={s.title} s={s} no={`A0${i + 1}`} index={i} />
                    ))}
                </ol>

                {/* Free 30-second sample */}
                <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.06] to-transparent p-6 md:flex-row md:items-center md:justify-between md:p-8">
                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-400/80">Video &amp; Content · Free sample</p>
                        <p className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-white">A free 30-second sample.</p>
                        <p className="mt-2 max-w-xl text-sm md:text-base text-white/60">Send us your raw files and we&apos;ll cut thirty seconds of them, free. You see how we work before anything is agreed.</p>
                    </div>
                    <a href={sampleLink} className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black hover:bg-white/90 transition-colors">
                        Send footage <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                {/* Pillar B */}
                <div className="mt-16 md:mt-24 mb-6 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                    <div className="flex items-baseline gap-4">
                        <span className="font-mono text-sm text-cyan-400/80">B</span>
                        <h3 className="text-2xl md:text-4xl font-semibold tracking-tight text-white">Websites &amp; Apps</h3>
                    </div>
                    <p className="font-mono text-xs tracking-widest uppercase text-white/40">Redesigns &amp; mobile fixes for US businesses</p>
                </div>
                <ol className="grid gap-4 md:grid-cols-3">
                    {webServices.map((s, i) => (
                        <ServiceCard key={s.title} s={s} no={`B0${i + 1}`} index={i} />
                    ))}
                </ol>
            </div>
        </section>
    );
}
