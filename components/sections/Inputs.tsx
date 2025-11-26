"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Check, AlertCircle } from "lucide-react";

export default function Inputs() {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [isShake, setIsShake] = useState(false);

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        if (e.target.value === "wrong") {
            setIsShake(true);
            setTimeout(() => setIsShake(false), 500);
        }
    };

    return (
        <section id="inputs" className="py-20 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-cyan-500">
                    Inputs & Forms
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Interactive form elements with validation and animations.
                </p>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4">

                {/* 1. Floating Label Input */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Floating Label</h3>
                    <div className="relative">
                        <input
                            type="text"
                            id="floating_outlined"
                            className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-transparent rounded-lg border-2 border-slate-300 appearance-none dark:text-white dark:border-slate-600 dark:focus:border-emerald-500 focus:outline-none focus:ring-0 focus:border-emerald-600 peer"
                            placeholder=" "
                        />
                        <label
                            htmlFor="floating_outlined"
                            className="absolute text-sm text-slate-500 dark:text-slate-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-slate-50 dark:bg-slate-950 px-2 peer-focus:px-2 peer-focus:text-emerald-600 peer-focus:dark:text-emerald-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1"
                        >
                            Username
                        </label>
                    </div>
                    <p className="text-sm text-slate-500">Focus the input to see the label float up.</p>
                </div>

                {/* 2. Animated Password Input */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Password Toggle & Shake</h3>
                    <motion.div
                        animate={isShake ? { x: [-10, 10, -10, 10, 0] } : {}}
                        transition={{ duration: 0.4 }}
                        className="relative"
                    >
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={handlePasswordChange}
                            className={`block w-full px-4 py-3 text-slate-900 bg-white dark:bg-slate-900 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors ${password === "wrong"
                                    ? "border-red-500 focus:ring-red-200 dark:focus:ring-red-900"
                                    : "border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-emerald-200 dark:focus:ring-emerald-900"
                                }`}
                            placeholder="Type 'wrong' to shake"
                        />
                        <button
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </motion.div>
                    <div className="flex gap-2 text-sm">
                        <span className={`flex items-center gap-1 ${password.length > 8 ? "text-emerald-500" : "text-slate-400"}`}>
                            <Check size={14} /> 8+ chars
                        </span>
                        <span className={`flex items-center gap-1 ${/[0-9]/.test(password) ? "text-emerald-500" : "text-slate-400"}`}>
                            <Check size={14} /> Number
                        </span>
                    </div>
                </div>

                {/* 3. Input Focus Glow */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Neon Focus Glow</h3>
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-0 group-focus-within:opacity-100 transition duration-1000 group-hover:opacity-100"></div>
                        <input
                            type="email"
                            className="relative w-full px-4 py-3 bg-white dark:bg-black rounded-lg leading-none flex items-center divide-x divide-slate-600 focus:outline-none text-slate-800 dark:text-slate-200 placeholder-slate-400"
                            placeholder="Enter your email"
                        />
                    </div>
                </div>

                {/* 4. Search with Expand Animation */}
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Expandable Search</h3>
                    <div className="flex justify-start">
                        <div className="relative group">
                            <input
                                type="text"
                                className="w-12 h-12 bg-transparent border-2 border-slate-300 dark:border-slate-700 rounded-full pl-12 pr-4 focus:w-64 focus:border-emerald-500 transition-all duration-500 outline-none cursor-pointer focus:cursor-text text-slate-800 dark:text-white"
                                placeholder="Search..."
                            />
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute left-3 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-500 pointer-events-none"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
