"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

export default function Creative() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="creative" className="py-20 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-lime-500 to-emerald-500">
                    Creative Effects
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Advanced CSS properties and interactive components.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

                {/* 1. Clip Path Animation */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Clip-Path Reveal</h3>
                    <div className="relative h-64 bg-slate-900 rounded-2xl overflow-hidden group cursor-pointer">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-2xl font-bold text-white">Hover Me</span>
                        </div>
                        <div
                            className="absolute inset-0 bg-lime-500 transition-all duration-700 ease-in-out [clip-path:circle(0%_at_50%_50%)] group-hover:[clip-path:circle(150%_at_50%_50%)] flex items-center justify-center"
                        >
                            <span className="text-2xl font-bold text-slate-900">Revealed!</span>
                        </div>
                    </div>
                </div>

                {/* 2. Morphing Blob */}
                <div className="space-y-4 flex flex-col items-center">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Morphing Shape</h3>
                    <div className="w-64 h-64 bg-gradient-to-br from-purple-500 to-pink-500 animate-morph"></div>
                    <style jsx>{`
            @keyframes morph {
              0% { border-radius: 60% 40% 30% 70%/60% 30% 70% 40%; }
              50% { border-radius: 30% 60% 70% 40%/50% 60% 30% 60%; }
              100% { border-radius: 60% 40% 30% 70%/60% 30% 70% 40%; }
            }
            .animate-morph {
              animation: morph 8s ease-in-out infinite;
            }
          `}</style>
                </div>

                {/* 3. CSS-Only Modal (React State Version) */}
                <div className="space-y-4 flex flex-col items-center justify-center">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Modal Animation</h3>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-8 py-3 bg-indigo-600 text-white rounded-lg shadow-lg hover:bg-indigo-700 transition-colors"
                    >
                        Open Modal
                    </button>

                    <AnimatePresence>
                        {isModalOpen && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setIsModalOpen(false)}
                                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                                />
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                    className="relative bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-2xl max-w-md w-full z-10 border border-slate-200 dark:border-slate-800"
                                >
                                    <button
                                        onClick={() => setIsModalOpen(false)}
                                        className="absolute top-4 right-4 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                    >
                                        <X size={24} />
                                    </button>
                                    <h3 className="text-2xl font-bold mb-4">Beautiful Modal</h3>
                                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                                        This modal animates in with a smooth scale and fade effect using Framer Motion.
                                        The backdrop also has a blur effect.
                                    </p>
                                    <div className="flex justify-end gap-4">
                                        <button
                                            onClick={() => setIsModalOpen(false)}
                                            className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                                        >
                                            Close
                                        </button>
                                        <button
                                            onClick={() => setIsModalOpen(false)}
                                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                                        >
                                            Understood
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        )}
                    </AnimatePresence>
                </div>

                {/* 4. Animated Background Gradient */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Animated Gradient</h3>
                    <div className="h-64 rounded-2xl bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 animate-gradient-x flex items-center justify-center">
                        <span className="text-white font-bold text-2xl drop-shadow-md">Gradient Flow</span>
                    </div>
                    <style jsx>{`
            @keyframes gradient-x {
              0%, 100% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
            }
            .animate-gradient-x {
              background-size: 200% 200%;
              animation: gradient-x 3s ease infinite;
            }
          `}</style>
                </div>

            </div>
        </section>
    );
}
