"use client";

import { ArrowRight, Heart, Share2, Star } from "lucide-react";

export default function HoverEffectsDemo() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* 1. Image Zoom In/Out */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Image Zoom</h3>
                <div className="overflow-hidden rounded-xl cursor-pointer group relative h-64 w-full">
                    <img
                        src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2940&q=80"
                        alt="Mountain Landscape"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white font-medium px-4 py-2 border border-white rounded-full">View Details</span>
                    </div>
                </div>
            </div>

            {/* 2. Image Blur on Hover */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Blur Reveal</h3>
                <div className="relative overflow-hidden rounded-xl cursor-pointer group h-64 w-full">
                    <img
                        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2940&q=80"
                        alt="Forest"
                        className="h-full w-full object-cover transition-all duration-500 group-hover:blur-sm"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h4 className="text-3xl font-bold text-white drop-shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Explore</h4>
                    </div>
                </div>
            </div>

            {/* 3. Card Tilt Effect */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">3D Tilt Card</h3>
                <div className="perspective-1000">
                    <div className="group relative h-64 w-full rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-8 text-white shadow-xl transition-all duration-500 transform-style-3d hover:rotate-y-12 hover:rotate-x-12 hover:shadow-2xl">
                        <div className="transform-style-3d group-hover:translate-z-12">
                            <Star className="h-12 w-12 mb-4 text-yellow-300" />
                            <h4 className="text-2xl font-bold mb-2">Premium Plan</h4>
                            <p className="opacity-90">Hover over me to see the 3D tilt effect in action.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Button Hover Animations */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Button Animations</h3>
                <div className="flex flex-wrap gap-4">
                    {/* Color Slide */}
                    <button className="relative overflow-hidden px-6 py-3 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white font-medium group">
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">Slide Fill</span>
                        <div className="absolute inset-0 bg-indigo-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                    </button>

                    {/* Glow */}
                    <button className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow-lg hover:shadow-indigo-500/50 transition-shadow duration-300">
                        Glow Effect
                    </button>

                    {/* Ripple */}
                    <button className="relative px-6 py-3 rounded-lg border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 font-medium overflow-hidden group">
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">Ripple</span>
                        <div className="absolute inset-0 bg-indigo-600 rounded-full transform scale-0 group-hover:scale-150 transition-transform duration-500 origin-center opacity-100" />
                    </button>
                </div>
            </div>

            {/* 5. Text Shimmer */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Text Shimmer</h3>
                <div className="p-6 bg-slate-900 rounded-xl">
                    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-500 via-white to-slate-500 bg-[length:200%_auto] hover:animate-shimmer cursor-default">
                        Hover to Shimmer
                    </h1>
                </div>
            </div>

            {/* 6. Icon Rotation */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Icon Interactions</h3>
                <div className="flex gap-6">
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-full shadow-sm hover:shadow-md transition-all group cursor-pointer">
                        <Share2 className="h-6 w-6 text-slate-600 dark:text-slate-400 group-hover:rotate-180 transition-transform duration-500" />
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-full shadow-sm hover:shadow-md transition-all group cursor-pointer">
                        <Heart className="h-6 w-6 text-slate-600 dark:text-slate-400 group-hover:scale-125 group-hover:text-red-500 group-hover:fill-red-500 transition-all duration-300" />
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-full shadow-sm hover:shadow-md transition-all group cursor-pointer">
                        <ArrowRight className="h-6 w-6 text-slate-600 dark:text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </div>

            {/* 7. Spotlight Hover Effect */}
            <div className="space-y-4 md:col-span-2 lg:col-span-1">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Spotlight Effect</h3>
                <div className="group relative rounded-xl bg-slate-900 p-8 border border-slate-800 overflow-hidden">
                    <div className="absolute -inset-px bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-100 transition duration-500 blur-lg group-hover:blur-md" />
                    <div className="relative h-full bg-slate-900 rounded-lg p-6 ring-1 ring-white/10">
                        <h4 className="text-xl font-bold text-white mb-2">Hover Me</h4>
                        <p className="text-slate-400">
                            A glowing spotlight effect that follows the card's border, creating a premium feel.
                        </p>
                    </div>
                </div>
            </div>

            {/* 8. Magnetic Button (Simulated) */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Magnetic Button</h3>
                <div className="flex justify-center p-8 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <button className="relative px-8 py-4 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold transition-transform duration-200 ease-out hover:scale-110 active:scale-95 shadow-xl hover:shadow-2xl">
                        <span className="relative z-10">Magnetic Pull</span>
                    </button>
                </div>
            </div>

        </div>
    );
}

