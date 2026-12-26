"use client";

import { useEffect, useState } from "react";
import { Mail, Send, CheckCircle, Smartphone, MapPin, ArrowRight } from "lucide-react";
import { site, auditLinks, sampleLink, emailLink } from "@/content/site";
import { motion, AnimatePresence } from "framer-motion";

const ContactInput = ({ name, id, type = "text", required, onChange, label, isTextArea = false }: any) => {
    return (
        <div className="relative group overflow-hidden pt-4 md:pt-6">
            {isTextArea ? (
                <textarea
                    name={name}
                    id={id}
                    required={required}
                    onChange={onChange}
                    className="w-full bg-transparent border-b border-white/20 py-1.5 md:py-4 text-xs md:text-xl outline-none focus:border-white transition-colors peer resize-none relative z-10"
                    placeholder=" "
                    rows={3}
                />
            ) : (
                <input
                    name={name}
                    id={id}
                    type={type}
                    required={required}
                    onChange={onChange}
                    className="w-full bg-transparent border-b border-white/20 py-1.5 md:py-4 text-xs md:text-xl outline-none focus:border-white transition-colors peer relative z-10"
                    placeholder=" "
                />
            )}

            <label className="absolute left-0 top-5 md:top-10 text-white/50 text-[10px] md:text-lg transition-all peer-focus:top-0 md:peer-focus:top-0 peer-focus:text-[9px] md:peer-focus:text-xs peer-focus:text-white/70 peer-not-placeholder-shown:top-0 md:peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-[9px] md:peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-white/70 pointer-events-none z-10">
                {label}
            </label>
            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-white peer-focus:w-full transition-all duration-500 ease-out shadow-[0_0_10px_white] z-10" />
        </div>
    );
};

export default function Contact() {
    const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

    // Filled by the audit checklist's "Prefill contact form" button.
    useEffect(() => {
        const onPrefill = (e: Event) => {
            const msg = (e as CustomEvent<{ message?: string }>).detail?.message;
            if (typeof msg !== "string") return;
            const ta = document.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
            if (!ta) return;
            const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
            setter?.call(ta, msg);
            ta.dispatchEvent(new Event("input", { bubbles: true }));
        };
        window.addEventListener("wara:prefill-contact", onPrefill);
        return () => window.removeEventListener("wara:prefill-contact", onPrefill);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('sending');

        const formData = new FormData(e.target as HTMLFormElement);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            assetsLink: formData.get('assetsLink'),
            message: formData.get('message'),
        };

        try {
            // Artificial delay for cinematic effect (2 seconds minimum)
            const [response] = await Promise.all([
                fetch('/api/send', {
                    method: 'POST',
                    body: JSON.stringify(data),
                    headers: { 'Content-Type': 'application/json' },
                }),
                new Promise(resolve => setTimeout(resolve, 2000))
            ]);

            const result = await response.json().catch(() => null);
            // Only a real 2xx with no error counts as sent.
            if (response.ok && result && !result.error) {
                setFormState('sent');
            } else {
                console.error("Send failed:", response.status, result);
                setFormState('error');
            }
        } catch (error) {
            console.error(error);
            setFormState('error');
        }
    };

    const handleInputChange = () => {
        if (formState === 'sent' || formState === 'error') {
            setFormState('idle');
        }
    };

    return (
        <section id="contact" className="w-full py-32 px-4 md:px-12 bg-black text-white relative z-10 overflow-hidden">
            {/* Free 2-Minute Audit CTA */}
            <div id="audit-cta" className="max-w-7xl mx-auto relative z-20 mb-24 md:mb-32 scroll-mt-28">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-7 md:p-12 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between"
                >
                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-400/80">Websites &amp; Apps · Free</p>
                        <h2 className="mt-3 text-3xl md:text-6xl font-bold tracking-tighter text-white">Free 2-Minute <span className="text-white/40">Audit</span></h2>
                        <p className="mt-3 max-w-xl text-sm md:text-lg text-white/60 leading-relaxed">
                            Send your website URL by email or WhatsApp. We&apos;ll mark what costs you visitors on a phone.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={auditLinks.email} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm md:text-base font-bold text-black hover:bg-white/90 transition-colors">
                            Email your URL <ArrowRight className="w-4 h-4" />
                        </a>
                        <a href={auditLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm md:text-base font-medium text-white hover:border-white/50 transition-colors">
                            WhatsApp your URL
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Background Wireframe/Grid */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Left Column: Transmission Status */}
                <div className="space-y-8 md:space-y-12">
                    <div className="text-center md:text-left">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-7xl font-bold tracking-tighter mb-4 md:mb-6"
                        >
                            Start a<br /><span className="text-white/40">project</span>
                        </motion.h2>
                        <p className="text-sm md:text-xl text-white/50 max-w-md mx-auto md:mx-0 leading-relaxed">
                            Tell us about your video or your website. We&apos;ll reply with a plan.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {[
                            { icon: Mail, label: "EMAIL", value: site.email, href: emailLink },
                            { icon: Smartphone, label: "WHATSAPP", value: site.whatsapp.display, href: site.whatsapp.href },
                            { icon: MapPin, label: "BASE", value: "Dhaka, Bangladesh", href: null }
                        ].map((item, i) => {
                            const Component = item.href ? motion.a : motion.div;
                            return (
                                <Component
                                    key={item.label}
                                    href={item.href || undefined}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`group flex items-center gap-3 md:gap-6 p-3 md:p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 ${item.href ? 'hover:border-white/30 hover:bg-white/10 cursor-pointer' : 'cursor-default'}`}
                                >
                                    <div className={`w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/10 flex items-center justify-center transition-colors duration-300 ${item.href ? 'group-hover:bg-white text-black' : 'text-white'}`}>
                                        <item.icon className={`w-3 h-3 md:w-5 md:h-5 transition-colors ${item.href ? 'text-white group-hover:text-black' : 'text-white'}`} />
                                    </div>
                                    <div>
                                        <p className="text-[8px] md:text-xs tracking-widest text-white/40 mb-1">{item.label}</p>
                                        <p className="text-xs md:text-lg font-medium truncate">{item.value}</p>
                                    </div>
                                </Component>
                            );
                        })}
                    </div>
                </div>

                {/* Right Column: Holographic Terminal form */}
                <div className="relative">
                    {/* Decorative Corner Brackets */}
                    <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-white/30" />
                    <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-white/30" />

                    <form id="contact-form" onSubmit={handleSubmit} className="relative p-8 md:p-12 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden h-full flex flex-col justify-between">

                        {/* Scanline Texture */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />

                        <div className="space-y-4 md:space-y-8 relative z-10 flex-grow">
                            <ContactInput
                                name="name"
                                id="contact-name-input"
                                required
                                onChange={handleInputChange}
                                label="NAME"
                            />
                            <ContactInput
                                name="email"
                                type="email"
                                required
                                onChange={handleInputChange}
                                label="EMAIL"
                            />
                            <ContactInput
                                name="assetsLink"
                                onChange={handleInputChange}
                                label="WEBSITE OR FOOTAGE LINK"
                            />
                            <ContactInput
                                name="message"
                                id="contact-message"
                                required
                                onChange={handleInputChange}
                                label="MESSAGE"
                                isTextArea
                            />
                        </div>

                        <div className="mt-12">
                            <AnimatePresence mode="wait">
                                {formState === 'idle' && (
                                    <motion.button
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        type="submit"
                                        className="w-full py-2 md:py-4 bg-white text-black font-bold text-[10px] md:text-lg tracking-widest hover:bg-white/90 transition-colors flex items-center justify-center gap-2 group"
                                    >
                                        SEND MESSAGE
                                        <Send className="w-2.5 h-2.5 md:w-4 md:h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </motion.button>
                                )}

                                {formState === 'sending' && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                                        className="w-full py-4 bg-white/10 text-white font-mono text-center tracking-widest border border-white/20"
                                    >
                                        SENDING...
                                        <div className="h-1 w-full bg-white/10 mt-2 overflow-hidden">
                                            <div className="h-full bg-white w-full animate-progress origin-left" />
                                        </div>
                                    </motion.div>
                                )}

                                {formState === 'sent' && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="w-full py-4 bg-green-500/20 border border-green-500/50 text-green-400 font-bold tracking-widest text-center flex items-center justify-center gap-3"
                                    >
                                        <CheckCircle className="w-5 h-5" />
                                        MESSAGE SENT
                                    </motion.div>
                                )}

                                {formState === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        role="alert"
                                        className="w-full py-4 px-4 bg-red-500/10 border border-red-500/40 text-red-300 text-sm md:text-base text-center rounded-lg"
                                    >
                                        Your message wasn&apos;t sent. Please try again, or email{" "}
                                        <a href={emailLink} className="underline underline-offset-4">{site.email}</a> or message us on{" "}
                                        <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp</a>.
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            <p className="mt-4 text-center text-xs md:text-sm text-white/40">
                                Video project? <a href={sampleLink} className="text-white/70 underline underline-offset-4 hover:text-white">Ask for a free 30-second sample.</a>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
