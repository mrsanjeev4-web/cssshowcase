"use client";

import { useState } from "react";
import { Moon, Sun, X } from "lucide-react";

export default function CreativeEffectsDemo() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);

    return (
        <div className="space-y-16">

            {/* 1. Clip-path Animations */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Clip-path Morph</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="group relative h-48 bg-indigo-600 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-purple-600 transition-all duration-700 ease-in-out clip-path-circle group-hover:clip-path-full"></div>
                        <span className="relative z-10 text-white font-bold text-lg">Circle Reveal</span>
                    </div>
                    <div className="group relative h-48 bg-pink-600 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-orange-500 transition-all duration-700 ease-in-out clip-path-slant group-hover:clip-path-full"></div>
                        <span className="relative z-10 text-white font-bold text-lg">Slant Reveal</span>
                    </div>
                    <div className="group relative h-48 bg-teal-600 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-emerald-500 transition-all duration-700 ease-in-out clip-path-inset group-hover:clip-path-full"></div>
                        <span className="relative z-10 text-white font-bold text-lg">Inset Reveal</span>
                    </div>
                </div>
            </div>

            {/* 2. Animated Background Gradients */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Animated Gradient</h3>
                <div className="h-64 rounded-xl w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-[length:200%_200%] animate-gradient-xy flex items-center justify-center">
                    <h2 className="text-4xl font-bold text-white drop-shadow-md">Gradient Flow</h2>
                </div>
            </div>

            {/* 3. CSS-only Modal (Simulated with React state for accessibility, but styled with CSS) */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">CSS Modal Effect</h3>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg"
                >
                    Open Modal
                </button>

                {/* Modal Overlay */}
                <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${isModalOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
                    {/* Modal Content */}
                    <div className={`bg-white dark:bg-slate-900 rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all duration-300 ${isModalOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-8"}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Creative Modal</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                                <X size={24} />
                            </button>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mb-6">
                            This modal uses a backdrop blur effect and a smooth scale/translate animation for entrance.
                        </p>
                        <div className="flex justify-end gap-4">
                            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                                Cancel
                            </button>
                            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Theme Toggle & Waves */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Theme Toggle & Waves</h3>
                <div className={`relative h-80 rounded-xl overflow-hidden transition-colors duration-500 ${isDark ? "bg-slate-900" : "bg-sky-200"}`}>

                    <div className="absolute top-4 right-4 z-20">
                        <button
                            onClick={() => setIsDark(!isDark)}
                            className={`p-3 rounded-full shadow-lg transition-all duration-500 ${isDark ? "bg-slate-800 text-yellow-400" : "bg-white text-orange-500"}`}
                        >
                            {isDark ? <Moon size={24} /> : <Sun size={24} />}
                        </button>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center z-10">
                        <h2 className={`text-4xl font-bold transition-colors duration-500 ${isDark ? "text-white" : "text-sky-900"}`}>
                            {isDark ? "Good Night" : "Good Morning"}
                        </h2>
                    </div>

                    {/* Sun/Moon */}
                    <div className={`absolute w-24 h-24 rounded-full transition-all duration-1000 ease-in-out ${isDark ? "bg-slate-100 top-10 left-10 shadow-[0_0_50px_rgba(255,255,255,0.5)]" : "bg-yellow-400 top-10 left-[80%] shadow-[0_0_50px_rgba(253,224,71,0.8)]"}`}></div>

                    {/* Waves */}
                    <div className="absolute bottom-0 left-0 w-full">
                        <svg className="waves" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"
                            viewBox="0 24 150 28" preserveAspectRatio="none" shapeRendering="auto">
                            <defs>
                                <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
                            </defs>
                            <g className="parallax">
                                <use xlinkHref="#gentle-wave" x="48" y="0" fill={isDark ? "rgba(30, 41, 59, 0.7)" : "rgba(255,255,255,0.7)"} />
                                <use xlinkHref="#gentle-wave" x="48" y="3" fill={isDark ? "rgba(30, 41, 59, 0.5)" : "rgba(255,255,255,0.5)"} />
                                <use xlinkHref="#gentle-wave" x="48" y="5" fill={isDark ? "rgba(30, 41, 59, 0.3)" : "rgba(255,255,255,0.3)"} />
                                <use xlinkHref="#gentle-wave" x="48" y="7" fill={isDark ? "rgb(30, 41, 59)" : "#fff"} />
                            </g>
                        </svg>
                    </div>
                </div>
            </div>

        </div>
    );
}
