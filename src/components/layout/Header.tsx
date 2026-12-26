"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "../ui/Magnetic";
import { useAudio } from "@/hooks/useAudio";

const navItems = [
    { name: "Services", href: "#services" },
    { name: "Work", href: "#work" },
    { name: "Web & Apps", href: "#web" },
    { name: "Checklist", href: "#audit" },
    { name: "Contact", href: "#contact" },
];

export default function Header() {
    const lenis = useLenis();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { playHover, playClick } = useAudio();

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        playClick();
        setIsMenuOpen(false);
        if (lenis) {
            lenis.scrollTo(href, { duration: 1.5 });
        } else {
            const element = document.querySelector(href);
            element?.scrollIntoView({ behavior: "smooth" });
        }
    };

    const toggleMenu = () => {
        playClick();
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-[100] px-6 py-5 md:px-12 flex items-center justify-between backdrop-blur-sm bg-black/10 border-b border-white/5 pointer-events-auto">
            {/* Logo */}
            <div className="flex items-center relative z-[102]">
                <Link href="/" onClick={() => { playClick(); setIsMenuOpen(false); }} className="text-xl font-bold tracking-tighter text-white z-50 mix-blend-difference cursor-pointer">
                    WARA gfx
                </Link>
            </div>

            {/* Right: Navigation (Desktop) */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-7">
                {navItems.map((item) => (
                    <Magnetic key={item.name}>
                        <a
                            href={item.href}
                            onClick={(e) => handleScroll(e, item.href)}
                            onMouseEnter={playHover}
                            className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-300 cursor-pointer relative z-50 px-2 py-1"
                        >
                            {item.name}
                        </a>
                    </Magnetic>
                ))}
                <a
                    href="#audit-cta"
                    onClick={(e) => handleScroll(e, "#audit-cta")}
                    onMouseEnter={playHover}
                    className="ml-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black hover:bg-white/90 transition-colors relative z-50"
                >
                    Free 2-Minute Audit
                </a>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
                onClick={toggleMenu}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                className="md:hidden relative z-[102] text-white/70 hover:text-white p-2"
            >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="absolute top-full left-0 right-0 bg-black/95 border-b border-white/10 backdrop-blur-xl z-[99] overflow-hidden md:hidden"
                    >
                        <div className="flex flex-col items-center py-6 gap-6">
                            {navItems.map((item, index) => (
                                <motion.a
                                    key={item.name}
                                    href={item.href}
                                    onClick={(e) => handleScroll(e, item.href)}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ delay: 0.05 + index * 0.05, duration: 0.3 }}
                                    className="text-sm font-medium text-white/70 hover:text-white uppercase tracking-wider"
                                >
                                    {item.name}
                                </motion.a>
                            ))}
                            <a
                                href="#audit-cta"
                                onClick={(e) => handleScroll(e, "#audit-cta")}
                                className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-black"
                            >
                                Free 2-Minute Audit
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
