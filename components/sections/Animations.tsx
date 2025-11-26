"use client";

import { motion } from "framer-motion";

export default function Animations() {
    return (
        <section id="animations" className="py-20 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-fuchsia-500">
                    CSS Animations
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Pure CSS loading states and creative animations.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

                {/* 1. Loading Spinners */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col items-center gap-8">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Loaders</h3>
                    <div className="flex gap-8 items-center">
                        {/* Spinner 1 */}
                        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>

                        {/* Spinner 2 */}
                        <div className="relative w-10 h-10">
                            <div className="absolute top-0 left-0 w-full h-full border-4 border-purple-200 rounded-full"></div>
                            <div className="absolute top-0 left-0 w-full h-full border-4 border-purple-600 rounded-full border-t-transparent animate-spin"></div>
                        </div>

                        {/* Pulse */}
                        <div className="w-4 h-4 bg-pink-500 rounded-full animate-ping"></div>
                    </div>

                    {/* Bouncing Balls */}
                    <div className="flex gap-2">
                        <div className="w-3 h-3 bg-slate-800 dark:bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="w-3 h-3 bg-slate-800 dark:bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-3 h-3 bg-slate-800 dark:bg-white rounded-full animate-bounce"></div>
                    </div>
                </div>

                {/* 2. Skeleton Loading */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Skeleton Screen</h3>
                    <div className="animate-pulse space-y-4">
                        <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
                        <div className="space-y-2">
                            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
                            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2"></div>
                        </div>
                    </div>
                </div>

                {/* 3. Wave Animation */}
                <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-8 rounded-2xl shadow-sm border border-transparent overflow-hidden relative h-64 flex items-center justify-center">
                    <h3 className="text-2xl font-bold text-white z-10">Wave Effect</h3>
                    <div className="absolute bottom-0 left-0 right-0 h-full w-full opacity-30">
                        <div className="absolute bottom-0 left-0 w-[200%] h-full bg-white/30 rounded-[40%] animate-[wave_10s_infinite_linear] -translate-x-1/2 translate-y-[60%]"></div>
                        <div className="absolute bottom-0 left-0 w-[200%] h-full bg-white/30 rounded-[40%] animate-[wave_12s_infinite_linear] -translate-x-1/2 translate-y-[65%]"></div>
                    </div>
                    <style jsx>{`
            @keyframes wave {
              0% { transform: translateX(-50%) rotate(0deg); }
              100% { transform: translateX(-50%) rotate(360deg); }
            }
          `}</style>
                </div>

                {/* 4. Typewriter Effect (CSS only version) */}
                <div className="bg-black p-8 rounded-2xl flex items-center justify-center">
                    <div className="w-max">
                        <h3 className="text-xl font-mono text-green-500 overflow-hidden border-r-2 border-green-500 whitespace-nowrap animate-typewriter">
                            console.log("Hello World");
                        </h3>
                    </div>
                    <style jsx>{`
            @keyframes typewriter {
              from { width: 0; }
              to { width: 100%; }
            }
            .animate-typewriter {
              animation: typewriter 3s steps(30, end) infinite alternate, blink .75s step-end infinite;
            }
            @keyframes blink {
              from, to { border-color: transparent }
              50% { border-color: #22c55e; }
            }
          `}</style>
                </div>

                {/* 5. Pulsing Circles */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-center h-64 relative overflow-hidden">
                    <div className="absolute w-32 h-32 bg-indigo-500/20 rounded-full animate-ping"></div>
                    <div className="absolute w-24 h-24 bg-indigo-500/40 rounded-full animate-ping [animation-delay:0.2s]"></div>
                    <div className="relative z-10 w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                        Pulse
                    </div>
                </div>

            </div>
        </section>
    );
}
