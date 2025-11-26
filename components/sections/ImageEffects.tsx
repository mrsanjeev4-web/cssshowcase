"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ImageEffects() {
    const [activeSlide, setActiveSlide] = useState(0);
    const slides = [
        "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1974&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop",
    ];

    const nextSlide = () => setActiveSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <section id="images" className="py-20 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
                    Image Effects
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Creative ways to display and interact with images.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* 1. B&W to Color Transition */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">B&W to Color</h3>
                    <div className="group relative overflow-hidden rounded-2xl h-80 cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop"
                            alt="City"
                            className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                        />
                        <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            Hover to colorize
                        </div>
                    </div>
                </div>

                {/* 2. Glassmorphism Effect */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Glassmorphism Overlay</h3>
                    <div className="relative h-80 rounded-2xl overflow-hidden bg-[url('https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center group">
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-64 p-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl transform transition-transform duration-500 group-hover:scale-110">
                                <h4 className="text-white font-bold text-lg mb-2">Glass Card</h4>
                                <p className="text-white/80 text-sm">
                                    This card uses backdrop-filter to create a frosted glass effect.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Image Flip Card */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Flip Card</h3>
                    <div className="group h-80 [perspective:1000px]">
                        <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                            {/* Front */}
                            <div className="absolute inset-0 h-full w-full rounded-2xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
                                    alt="Front"
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                    <span className="text-white font-bold text-xl">Hover to Flip</span>
                                </div>
                            </div>

                            {/* Back */}
                            <div className="absolute inset-0 h-full w-full rounded-2xl bg-slate-900 p-8 text-white [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-center items-center text-center">
                                <h4 className="text-2xl font-bold mb-4">Details Revealed</h4>
                                <p className="text-slate-300">
                                    Perfect for product cards or team profiles where you want to hide secondary information.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. CSS-only Carousel (with React state for controls) */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Custom Carousel</h3>
                    <div className="relative h-80 rounded-2xl overflow-hidden group">
                        <div
                            className="flex h-full transition-transform duration-500 ease-out"
                            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
                        >
                            {slides.map((src, index) => (
                                <div key={index} className="min-w-full h-full">
                                    <img src={src} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/40 transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/40 transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <ChevronRight size={24} />
                        </button>

                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveSlide(index)}
                                    className={`w-2 h-2 rounded-full transition-all ${activeSlide === index ? "bg-white w-6" : "bg-white/50"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
