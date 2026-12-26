"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Magnetic from "../ui/Magnetic";
import { sampleLink } from "@/content/site";

const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
};

const jumps = [
    { id: "work", label: "Video & Content" },
    { id: "web", label: "Websites & Apps" },
    { id: "audit", label: "Mobile Audit Checklist" },
];

export default function Hero() {
    return (
        <section id="hero" className="relative flex flex-col items-center justify-start pt-4 md:pt-2 pb-24 md:pb-16 w-full px-4 text-center overflow-hidden">
            {/* Animated Logo */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative w-full max-w-[15rem] sm:max-w-xs md:max-w-[17rem] lg:max-w-xs aspect-video mb-0 flex items-center justify-center pointer-events-none select-none"
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-contain"
                >
                    <source src="/animated_logo.webm" type="video/webm" />
                    <source src="/animated_logo.mov" type="video/quicktime" />
                    <div className="w-full h-full flex items-center justify-center bg-white/5 rounded-2xl">
                        <Play className="w-12 h-12 text-white/20" />
                    </div>
                </video>
            </motion.div>

            {/* Two-pillar headline */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="relative z-10 mt-2 font-mono text-[11px] md:text-xs uppercase tracking-[0.3em] text-white/40"
            >
                WARA gfx · Dhaka
            </motion.p>
            <motion.h1
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.5, duration: 0.9, ease: "easeOut" }}
                className="relative z-10 mt-3 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white leading-[1.02]"
            >
                Video &amp; Content.
                <br />
                <span className="text-white/50">Websites &amp; Apps.</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="relative z-10 mt-4 max-w-2xl text-sm md:text-xl text-white/60 leading-relaxed"
            >
                We edit short-form clips, testimonials and YouTube packaging, and we redesign websites and fix mobile UX and speed for US businesses.
            </motion.p>

            {/* CTAs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="mt-6 flex flex-col items-center gap-4 relative z-20"
            >
                <div className="flex flex-col sm:flex-row items-center gap-3">
                    <Magnetic>
                        <button
                            type="button"
                            onClick={() => scrollTo("audit-cta")}
                            className="relative px-7 py-3.5 md:px-8 md:py-4 bg-white text-black font-bold rounded-full flex items-center justify-center gap-2 cursor-pointer text-sm md:text-base hover:bg-white/90 transition-colors"
                        >
                            Free 2-Minute Audit
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </Magnetic>
                    <a
                        href={sampleLink}
                        className="px-7 py-3.5 md:px-8 md:py-4 rounded-full border border-white/20 text-white font-medium flex items-center justify-center gap-2 text-sm md:text-base hover:border-white/50 transition-colors"
                    >
                        Free 30-Second Sample
                    </a>
                </div>

                <nav aria-label="Jump to" className="flex flex-wrap justify-center gap-2">
                    {jumps.map((j) => (
                        <a
                            key={j.id}
                            href={`#${j.id}`}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollTo(j.id);
                            }}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-white/60 hover:text-white hover:border-white/30 transition-colors"
                        >
                            {j.label} ↓
                        </a>
                    ))}
                </nav>
            </motion.div>
        </section>
    );
}
