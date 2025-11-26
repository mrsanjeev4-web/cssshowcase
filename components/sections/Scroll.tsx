"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollAnimations() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

    return (
        <section id="scroll" className="py-20 border-t border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
                    Scroll Animations
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Elements that react to your scrolling behavior.
                </p>
            </div>

            <div className="space-y-32 px-4">

                {/* 1. Fade In Up */}
                <div className="flex justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center max-w-lg"
                    >
                        <div className="w-20 h-20 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                            ⬆️
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Fade In Up</h3>
                        <p className="text-slate-600 dark:text-slate-400">
                            This element fades in and moves up as you scroll it into view.
                            It uses Framer Motion's `whileInView` prop.
                        </p>
                    </motion.div>
                </div>

                {/* 2. Staggered List */}
                <div className="max-w-4xl mx-auto">
                    <h3 className="text-2xl font-bold text-center mb-12">Staggered Entrance</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item) => (
                            <motion.div
                                key={item}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: item * 0.2 }}
                                viewport={{ once: true }}
                                className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-lg border-l-4 border-rose-500"
                            >
                                <h4 className="text-xl font-bold mb-2">Step {item}</h4>
                                <p className="text-slate-500">
                                    This card slides in from the left with a slight delay relative to the previous one.
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* 3. Parallax Effect */}
                <div ref={containerRef} className="relative h-[400px] rounded-3xl overflow-hidden flex items-center justify-center">
                    <motion.div
                        style={{ y }}
                        className="absolute inset-0 w-full h-[120%] -top-[10%]"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"
                            alt="Parallax Background"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40"></div>
                    </motion.div>

                    <div className="relative z-10 text-center text-white p-8">
                        <h3 className="text-4xl font-bold mb-4">Parallax Scrolling</h3>
                        <p className="text-xl max-w-lg mx-auto">
                            The background image moves at a different speed than the foreground content, creating depth.
                        </p>
                    </div>
                </div>

                {/* 4. Scroll Progress Bar */}
                <div className="relative h-64 bg-slate-100 dark:bg-slate-900 rounded-3xl flex items-center justify-center overflow-hidden">
                    <motion.div
                        style={{ scaleX: scrollYProgress }}
                        className="absolute top-0 left-0 h-2 w-full bg-rose-500 origin-left z-20"
                    />
                    <div className="text-center p-8">
                        <h3 className="text-2xl font-bold mb-4">Scroll Progress</h3>
                        <p>Look at the bar at the top of this card filling up as you scroll past.</p>
                    </div>
                </div>

            </div>
        </section>
    );
}
