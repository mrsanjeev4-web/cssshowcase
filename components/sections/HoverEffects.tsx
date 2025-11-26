"use client";

import { motion } from "framer-motion";
import { ArrowRight, Heart, Share2, Star } from "lucide-react";

export default function HoverEffects() {
    return (
        <section id="hover" className="py-20">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400">
                    Hover Effects
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Interactive elements that respond to user engagement.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {/* 1. Image Zoom & Blur */}
                <div className="group relative overflow-hidden rounded-2xl h-64 cursor-pointer">
                    <img
                        src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2070&auto=format&fit=crop"
                        alt="Landscape"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:blur-sm"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-white font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            Zoom & Blur
                        </p>
                    </div>
                </div>

                {/* 2. Card Tilt Effect */}
                <motion.div
                    whileHover={{ rotateX: 5, rotateY: 5, scale: 1.02 }}
                    className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-4 cursor-pointer"
                    style={{ perspective: 1000 }}
                >
                    <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        <Star size={32} />
                    </div>
                    <h3 className="text-xl font-bold">3D Tilt Card</h3>
                    <p className="text-center text-slate-500 text-sm">
                        Hover over me to see a subtle 3D tilt effect using Framer Motion.
                    </p>
                </motion.div>

                {/* 3. Button Hover Animations */}
                <div className="bg-slate-100 dark:bg-slate-900 p-8 rounded-2xl flex flex-col gap-4 items-center justify-center">
                    <button className="relative px-6 py-3 font-bold text-white rounded-lg group overflow-hidden bg-purple-600">
                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></span>
                        <span className="relative flex items-center gap-2">
                            Slide Color <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                    </button>

                    <button className="px-6 py-3 font-bold text-indigo-600 border-2 border-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(79,70,229,0.5)]">
                        Glow Effect
                    </button>

                    <button className="relative px-6 py-3 font-bold text-slate-800 dark:text-white overflow-hidden group">
                        <span className="absolute inset-0 w-0 bg-teal-500 transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></span>
                        <span className="relative">Swipe Fill</span>
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-500 origin-left transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                    </button>
                </div>

                {/* 4. Text Shimmer */}
                <div className="bg-black p-8 rounded-2xl flex items-center justify-center">
                    <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-[linear-gradient(110deg,#939393,45%,#1e293b,55%,#939393)] bg-[length:250%_100%] animate-shimmer dark:bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] dark:text-slate-400">
                        Shimmer Text
                    </h3>
                    <style jsx>{`
            @keyframes shimmer {
              0% { background-position: 200% 0; }
              100% { background-position: -200% 0; }
            }
            .animate-shimmer {
              animation: shimmer 3s linear infinite;
            }
          `}</style>
                </div>

                {/* 5. Icon Hover Rotation */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex justify-center gap-8">
                    <div className="group cursor-pointer">
                        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-full text-red-500 group-hover:rotate-12 transition-transform duration-300">
                            <Heart size={32} className="fill-current" />
                        </div>
                    </div>
                    <div className="group cursor-pointer">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-full text-blue-500 group-hover:rotate-180 transition-transform duration-500">
                            <Share2 size={32} />
                        </div>
                    </div>
                </div>

                {/* 6. Card Reveal Mask */}
                <div className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer bg-slate-800">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h3 className="text-2xl font-bold text-white">Hover Me</h3>
                    </div>
                    <div className="absolute inset-0 bg-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out flex items-center justify-center">
                        <p className="text-white text-lg font-medium px-6 text-center">
                            Revealed Content with a smooth slide-up animation.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
