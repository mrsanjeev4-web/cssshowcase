"use client";

import { useState, useEffect } from "react";
import { Menu, X, Home, User, Settings, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NavbarDemo() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Simulate scroll for the sticky navbar demo
    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        if (e.currentTarget.scrollTop > 50) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    };

    return (
        <div className="space-y-16">

            {/* 1. Hamburger Menu Animation */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Animated Hamburger</h3>
                <div className="flex items-center justify-center p-8 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="relative w-12 h-12 flex flex-col items-center justify-center gap-1.5 group"
                    >
                        <span className={`w-8 h-0.5 bg-slate-800 dark:bg-white transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
                        <span className={`w-8 h-0.5 bg-slate-800 dark:bg-white transition-all duration-300 ${isMenuOpen ? "opacity-0" : "opacity-100"}`}></span>
                        <span className={`w-8 h-0.5 bg-slate-800 dark:bg-white transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
                    </button>
                </div>
            </div>

            {/* 2. Sliding Side Menu */}
            <div className="space-y-4 relative overflow-hidden h-96 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                <h3 className="absolute top-4 left-4 text-xl font-semibold text-slate-800 dark:text-slate-200 z-0">Sliding Side Menu</h3>

                <button
                    onClick={() => setIsMenuOpen(true)}
                    className="absolute top-4 right-4 p-2 bg-indigo-600 text-white rounded-lg z-0"
                >
                    Open Menu
                </button>

                <AnimatePresence>
                    {isMenuOpen && (
                        <>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsMenuOpen(false)}
                                className="absolute inset-0 bg-black/50 z-10 backdrop-blur-sm"
                            />
                            <motion.div
                                initial={{ x: "100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "100%" }}
                                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                className="absolute top-0 right-0 h-full w-64 bg-white dark:bg-slate-800 shadow-2xl z-20 p-6"
                            >
                                <div className="flex justify-between items-center mb-8">
                                    <h4 className="text-xl font-bold">Menu</h4>
                                    <button onClick={() => setIsMenuOpen(false)}>
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>
                                <nav className="space-y-4">
                                    {[
                                        { icon: Home, label: "Home" },
                                        { icon: User, label: "Profile" },
                                        { icon: Mail, label: "Messages" },
                                        { icon: Settings, label: "Settings" },
                                    ].map((item) => (
                                        <a key={item.label} href="#" className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                            <item.icon className="w-5 h-5 text-indigo-600" />
                                            <span className="font-medium">{item.label}</span>
                                        </a>
                                    ))}
                                </nav>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div>

            {/* 3. Sticky Navbar Changing Color */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Sticky Navbar Transition</h3>
                <div
                    className="relative h-80 overflow-y-scroll rounded-xl border border-slate-200 dark:border-slate-800 scroll-smooth"
                    onScroll={handleScroll}
                >
                    <div className={`sticky top-0 left-0 right-0 p-4 z-10 transition-all duration-300 flex justify-between items-center ${isScrolled ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"}`}>
                        <span className={`font-bold text-xl transition-colors ${isScrolled ? "text-indigo-600" : "text-white"}`}>Logo</span>
                        <div className="flex gap-4">
                            <span className={`text-sm font-medium ${isScrolled ? "text-slate-600 dark:text-slate-300" : "text-white/90"}`}>Home</span>
                            <span className={`text-sm font-medium ${isScrolled ? "text-slate-600 dark:text-slate-300" : "text-white/90"}`}>About</span>
                        </div>
                    </div>

                    {/* Hero Section */}
                    <div className="h-64 bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center -mt-16 pt-16">
                        <h2 className="text-3xl font-bold text-white">Scroll Down</h2>
                    </div>

                    {/* Content */}
                    <div className="p-8 space-y-8 bg-slate-50 dark:bg-slate-950">
                        <p className="text-slate-600 dark:text-slate-400">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">
                            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                        </p>
                        <p className="text-slate-600 dark:text-slate-400">
                            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}
