"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Disables transform animations when the visitor prefers reduced motion; opacity fades stay, so content is never stuck hidden. */
export default function MotionProvider({ children }: { children: ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
