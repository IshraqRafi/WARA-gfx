"use client";

import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";

const MAX_TILT = 5; // degrees

/** Subtle 3D tilt + pointer spotlight. Only on fine hover pointers, off under reduced motion. */
export default function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setEnabled(fine.matches && !reduce.matches);
        update();
        fine.addEventListener("change", update);
        reduce.addEventListener("change", update);
        return () => {
            fine.removeEventListener("change", update);
            reduce.removeEventListener("change", update);
        };
    }, []);

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!enabled || !el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--rx", `${((0.5 - py) * MAX_TILT * 2).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((px - 0.5) * MAX_TILT * 2).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        el.dataset.tilt = "on";
    };

    const reset = () => {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
        el.dataset.tilt = "off";
    };

    return (
        <div className={`tilt-wrap h-full ${className}`} style={{ perspective: "1000px" }}>
            <div
                ref={ref}
                data-tilt="off"
                data-tilt-enabled={enabled ? "true" : "false"}
                onPointerMove={onMove}
                onPointerLeave={reset}
                className="tilt-card relative h-full"
            >
                {children}
                <span aria-hidden className="tilt-spot pointer-events-none absolute inset-0 rounded-2xl" />
            </div>
        </div>
    );
}
