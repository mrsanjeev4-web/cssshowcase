"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ScrollAnimationsDemo() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

    return (
        <div className="space-y-24 py-12" ref={containerRef}>

            {/* 1. Fade In on Scroll */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Fade In on Scroll</h3>
                <div className="space-y-8">
                    {[1, 2, 3].map((item) => (
                        <motion.div
                            key={item}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="p-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700"
                        >
                            <h4 className="text-lg font-bold mb-2">Scroll Item {item}</h4>
                            <p className="text-slate-600 dark:text-slate-400">
                                This element fades in and moves up when it enters the viewport.
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* 2. Slide In Left/Right */}
            <div className="space-y-4 overflow-hidden">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Slide In Animations</h3>
                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="p-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl border-l-4 border-indigo-500"
                    >
                        <h4 className="text-lg font-bold text-indigo-900 dark:text-indigo-100">Slide from Left</h4>
                        <p className="text-indigo-800 dark:text-indigo-200">
                            Smooth spring animation entering from the left side.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, type: "spring", delay: 0.2 }}
                        className="p-8 bg-purple-100 dark:bg-purple-900/30 rounded-xl border-r-4 border-purple-500 text-right"
                    >
                        <h4 className="text-lg font-bold text-purple-900 dark:text-purple-100">Slide from Right</h4>
                        <p className="text-purple-800 dark:text-purple-200">
                            Smooth spring animation entering from the right side with delay.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* 3. Parallax Effect */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Parallax Scroll</h3>
                <div className="relative h-[400px] overflow-hidden rounded-xl bg-slate-900 flex items-center justify-center">
                    <motion.div
                        style={{ y }}
                        className="absolute inset-0 z-0"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Parallax Background"
                            className="w-full h-[150%] object-cover opacity-60"
                        />
                    </motion.div>
                    <div className="relative z-10 text-center p-8">
                        <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">Parallax Effect</h2>
                        <p className="text-xl text-slate-200 drop-shadow-md">
                            Background moves slower than the foreground content.
                        </p>
                    </div>
                </div>
            </div>

            {/* 4. Staggered Children */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Staggered Reveal</h3>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        visible: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <motion.div
                            key={i}
                            variants={{
                                hidden: { opacity: 0, scale: 0.8 },
                                visible: { opacity: 1, scale: 1 }
                            }}
                            className="aspect-square bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md"
                        >
                            {i}
                        </motion.div>
                    ))}
                </motion.div>
            </div>

        </div>
    );
}
