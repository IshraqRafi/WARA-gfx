"use client";

import { useCallback, useRef, useState, type PointerEvent } from "react";
import { MoveHorizontal, Phone, Menu } from "lucide-react";

function BeforeMock() {
    return (
        <div className="absolute inset-0 bg-[#f3f1ec] text-[#3a3a3a] select-none" aria-hidden>
            {/* cramped multi-row nav */}
            <div className="flex flex-wrap gap-x-2 gap-y-1 border-b border-[#d6d2c8] bg-[#e6e2d8] px-2 py-1.5 text-[7px] leading-tight text-[#555]">
                <span className="font-bold">Brightside Home Services LLC</span>
                <span>Home</span><span>About Us</span><span>Services</span><span>Gallery</span>
                <span>Testimonials</span><span>FAQ</span><span>Blog</span><span>Contact</span>
            </div>
            {/* clipped hero card */}
            <div className="relative mx-2 mt-2 h-[92px] overflow-hidden rounded-sm bg-[#c9d3dc]">
                <div className="absolute left-2 top-2 w-[150%] text-[8px] font-semibold leading-tight text-[#2b3a45]">
                    Welcome to our website — we offer plumbing, heating, roofing and electrical services
                </div>
                <div className="absolute -right-10 top-9 h-16 w-32 rotate-6 bg-[#9fb0bd]" />
            </div>
            {/* tiny text */}
            <div className="px-2 pt-2 text-[5.5px] leading-[1.35] text-[#6b6b6b]">
                <p>We are a family owned business serving the local area for many years with quality workmanship and friendly service. Our team of experienced professionals is ready to help with all of your home repair and maintenance needs, big or small. Please browse our website to learn more about what we do and the areas we cover.</p>
                <p className="mt-1">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1 px-2">
                {[1, 2, 3].map((n) => <div key={n} className="h-10 bg-[#ddd8cc]" />)}
            </div>
            <div className="px-2 pt-2 text-[5.5px] leading-[1.35] text-[#6b6b6b]">
                More information about our company history, our mission and our values can be found on the pages linked in the menu above. Thank you for visiting.
            </div>
            {/* buried, misaligned button */}
            <div className="absolute bottom-3 left-7 rounded-[2px] bg-[#b9b3a6] px-2 py-0.5 text-[6px] text-[#444]">click here</div>
            <div className="absolute bottom-1 right-2 text-[5px] text-[#999]">no click-to-call</div>
        </div>
    );
}

function AfterMock() {
    return (
        <div className="absolute inset-0 bg-[#0f1115] text-white select-none" aria-hidden>
            {/* clean single-row header */}
            <div className="flex items-center justify-between px-3 pt-3">
                <span className="text-[10px] font-bold tracking-tight">Brightside</span>
                <div className="flex items-center gap-1.5">
                    <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[8px] font-semibold text-black">
                        <Phone className="h-2.5 w-2.5" /> Call
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20">
                        <Menu className="h-3 w-3" />
                    </span>
                </div>
            </div>
            <div className="px-3 pt-6">
                <p className="text-[7px] font-medium uppercase tracking-[0.18em] text-cyan-300">Home repairs · Same week</p>
                <p className="mt-2 text-[19px] font-bold leading-[1.05] tracking-tight">Fixed right,<br />the first time.</p>
                <p className="mt-2 text-[9px] leading-snug text-white/70">Plumbing, heating and electrical repairs from a local team you can reach.</p>
                <div className="mt-4 flex h-10 items-center justify-center rounded-xl bg-cyan-400 text-[11px] font-bold text-black">Book a visit</div>
                <div className="mt-2 flex h-10 items-center justify-center rounded-xl border border-white/20 text-[10px] font-medium text-white">See services</div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2 px-3">
                {["Plumbing", "Heating", "Electrical", "Roofing"].map((s) => (
                    <div key={s} className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                        <div className="h-5 w-5 rounded-md bg-cyan-400/20" />
                        <p className="mt-1.5 text-[9px] font-medium">{s}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function BeforeAfter() {
    const [pos, setPos] = useState(50);
    const frameRef = useRef<HTMLDivElement>(null);
    const dragging = useRef(false);

    const setFromClientX = useCallback((clientX: number) => {
        const el = frameRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const pct = ((clientX - r.left) / r.width) * 100;
        setPos(Math.max(0, Math.min(100, Math.round(pct))));
    }, []);

    const onDown = (e: PointerEvent<HTMLDivElement>) => {
        dragging.current = true;
        (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        setFromClientX(e.clientX);
    };
    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (dragging.current) setFromClientX(e.clientX);
    };
    const onUp = (e: PointerEvent<HTMLDivElement>) => {
        dragging.current = false;
        (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
    };

    return (
        <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.02] p-5 md:grid-cols-[1fr_auto] md:gap-12 md:p-10" data-ba>
            <div className="order-2 md:order-1">
                <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-400/80">Illustrative Mobile Teardown · 390px Viewport (Example, not a client site)</p>
                <h3 className="mt-3 text-2xl md:text-4xl font-semibold tracking-tight text-white">Before <span className="text-white/40">/</span> After</h3>
                <p className="mt-3 max-w-md text-sm md:text-base leading-relaxed text-white/60">
                    An example small-business site on a phone, not a client site. Drag the divider to compare a cramped mobile layout with a mobile-first redesign.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-white/60">
                    <li><span className="mr-2 font-mono text-[10px] uppercase tracking-widest text-white/40">Before</span>Wrapped nav, tiny text, clipped hero, buried button, no click-to-call.</li>
                    <li><span className="mr-2 font-mono text-[10px] uppercase tracking-widest text-cyan-300/80">After</span>One-row header with Call, readable headline, thumb-sized CTA, clean spacing.</li>
                </ul>
                <p className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/40">
                    <MoveHorizontal className="h-3.5 w-3.5" /> Drag to compare
                </p>
            </div>

            <div className="order-1 flex flex-col items-center gap-4 md:order-2">
                {/* phone frame */}
                <div className="relative rounded-[2.2rem] border border-white/15 bg-[#1a1a1a] p-2.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
                    <div
                        ref={frameRef}
                        data-ba-surface
                        onPointerDown={onDown}
                        onPointerMove={onMove}
                        onPointerUp={onUp}
                        onPointerCancel={onUp}
                        className="relative h-[440px] w-[204px] cursor-ew-resize overflow-hidden rounded-[1.7rem] bg-black sm:h-[520px] sm:w-[240px]"
                        style={{ touchAction: "none" }}
                    >
                        <AfterMock />
                        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} data-ba-before>
                            <BeforeMock />
                        </div>
                        <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white/80 backdrop-blur">Before</span>
                        <span className="absolute right-2 top-2 rounded-full bg-cyan-400 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-black">After</span>
                        {/* divider */}
                        <div className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(255,255,255,0.6)]" style={{ left: `${pos}%` }} data-ba-divider>
                            <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/80 text-white backdrop-blur">
                                <MoveHorizontal className="h-4 w-4" />
                            </span>
                        </div>
                    </div>
                </div>
                <label className="flex w-[220px] items-center gap-3 sm:w-[256px]">
                    <span className="sr-only">Before and after mobile comparison</span>
                    <input
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={pos}
                        onChange={(e) => setPos(Number(e.target.value))}
                        aria-label="Before and after mobile comparison"
                        aria-valuetext={`${pos}% before, ${100 - pos}% after`}
                        data-ba-range
                        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-cyan-400"
                    />
                    <span className="w-9 text-right font-mono text-[11px] text-white/50" data-ba-value>{pos}%</span>
                </label>
            </div>
        </div>
    );
}
