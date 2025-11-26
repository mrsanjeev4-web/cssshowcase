"use client";

import { motion } from "framer-motion";
import { Check, Github, Linkedin, Twitter, ShoppingCart } from "lucide-react";

export default function Cards() {
    return (
        <section id="cards" className="py-20 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-500">
                    Cards & UI Components
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Modern card designs including Neumorphism and Glassmorphism.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

                {/* 1. Neumorphism Card */}
                <div className="flex flex-col items-center gap-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Neumorphism</h3>
                    <div className="w-full max-w-sm p-8 rounded-3xl bg-[#e0e5ec] dark:bg-[#1a1a1a] shadow-[9px_9px_16px_rgb(163,177,198),-9px_-9px_16px_rgba(255,255,255,0.5)] dark:shadow-[5px_5px_10px_#0d0d0d,-5px_-5px_10px_#272727] flex flex-col items-center text-center transition-colors duration-300">
                        <div className="w-20 h-20 rounded-full bg-[#e0e5ec] dark:bg-[#1a1a1a] shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff] dark:shadow-[inset_5px_5px_10px_#0d0d0d,inset_-5px_-5px_10px_#272727] mb-6 flex items-center justify-center">
                            <span className="text-2xl">🎨</span>
                        </div>
                        <h4 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-2">Soft UI</h4>
                        <p className="text-slate-500 dark:text-slate-400 mb-6">
                            Neumorphism (Soft UI) mimics real-world objects with soft shadows and highlights.
                        </p>
                        <button className="px-6 py-3 rounded-full bg-[#e0e5ec] dark:bg-[#1a1a1a] shadow-[5px_5px_10px_#bebebe,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#0d0d0d,-5px_-5px_10px_#272727] text-slate-700 dark:text-slate-200 font-semibold active:shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff] dark:active:shadow-[inset_5px_5px_10px_#0d0d0d,inset_-5px_-5px_10px_#272727] transition-all">
                            Press Me
                        </button>
                    </div>
                </div>

                {/* 2. Glassmorphism Profile Card */}
                <div className="flex flex-col items-center gap-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Glassmorphism</h3>
                    <div className="relative w-full max-w-sm h-[400px] flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
                        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full mix-blend-overlay filter blur-xl opacity-70 animate-blob"></div>
                        <div className="absolute top-10 right-10 w-20 h-20 bg-yellow-300 rounded-full mix-blend-overlay filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                        <div className="absolute -bottom-8 left-20 w-20 h-20 bg-pink-300 rounded-full mix-blend-overlay filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

                        <div className="relative z-10 w-64 p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl text-center">
                            <div className="w-20 h-20 mx-auto rounded-full border-2 border-white/50 p-1 mb-4">
                                <img
                                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop"
                                    alt="Profile"
                                    className="w-full h-full rounded-full object-cover"
                                />
                            </div>
                            <h4 className="text-white font-bold text-lg">Alex Morgan</h4>
                            <p className="text-white/80 text-sm mb-4">UX Designer</p>
                            <div className="flex justify-center gap-3">
                                <button className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors">
                                    <Twitter size={18} />
                                </button>
                                <button className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors">
                                    <Github size={18} />
                                </button>
                                <button className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors">
                                    <Linkedin size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Product Card with Hover Info */}
                <div className="flex flex-col items-center gap-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Product Card</h3>
                    <div className="group relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800">
                        <div className="h-48 bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-4">
                            <img
                                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop"
                                alt="Shoe"
                                className="h-full object-contain drop-shadow-xl group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-6">
                            <h4 className="text-xl font-bold mb-1">Nike Air Max</h4>
                            <p className="text-slate-500 text-sm mb-4">Running Collection</p>
                            <div className="flex items-center justify-between">
                                <span className="text-2xl font-bold text-slate-900 dark:text-white">$129</span>
                                <button className="p-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-indigo-600 dark:hover:bg-indigo-400 transition-colors">
                                    <ShoppingCart size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Hover Reveal Info */}
                        <div className="absolute inset-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
                            <h4 className="text-xl font-bold mb-4">Product Details</h4>
                            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 mb-6">
                                <li className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Breathable Mesh</li>
                                <li className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Max Air Unit</li>
                                <li className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Rubber Outsole</li>
                            </ul>
                            <button className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
