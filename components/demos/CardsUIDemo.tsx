"use client";

import { Check, User, Mail, Github, Twitter, Linkedin } from "lucide-react";

export default function CardsUIDemo() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* 1. Neumorphism Card */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Neumorphism</h3>
                <div className="p-8 rounded-2xl bg-[#e0e5ec] dark:bg-[#1a1a1a] shadow-[9px_9px_16px_rgb(163,177,198),-9px_-9px_16px_rgba(255,255,255,0.5)] dark:shadow-[5px_5px_10px_#0d0d0d,-5px_-5px_10px_#272727] flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-[#e0e5ec] dark:bg-[#1a1a1a] shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff] dark:shadow-[inset_5px_5px_10px_#0d0d0d,inset_-5px_-5px_10px_#272727] mb-6 flex items-center justify-center">
                        <User className="w-8 h-8 text-slate-500" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-2">Soft UI Card</h4>
                    <p className="text-slate-500 text-sm mb-6">
                        Soft shadows create a sense of depth and tactility, mimicking extruded plastic.
                    </p>
                    <button className="px-6 py-2 rounded-full bg-[#e0e5ec] dark:bg-[#1a1a1a] text-indigo-600 font-bold shadow-[5px_5px_10px_#bebebe,-5px_-5px_10px_#ffffff] dark:shadow-[5px_5px_10px_#0d0d0d,-5px_-5px_10px_#272727] active:shadow-[inset_5px_5px_10px_#bebebe,inset_-5px_-5px_10px_#ffffff] dark:active:shadow-[inset_5px_5px_10px_#0d0d0d,inset_-5px_-5px_10px_#272727] transition-all">
                        Action
                    </button>
                </div>
            </div>

            {/* 2. Glassmorphism Card */}
            <div className="space-y-4 relative">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Glassmorphism</h3>
                <div className="absolute top-20 right-10 w-32 h-32 bg-purple-500 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                <div className="absolute bottom-10 left-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl opacity-50 animate-pulse delay-700"></div>

                <div className="relative z-10 p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl text-white">
                    <h4 className="text-2xl font-bold mb-2">Glass Card</h4>
                    <p className="text-white/80 mb-6">
                        Frosted glass effect using backdrop-filter to blur the background elements.
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                            <span className="font-bold">1</span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                            <span className="font-bold">2</span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                            <span className="font-bold">3</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Product Card with Hover Info */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Product Card</h3>
                <div className="group relative w-full h-80 rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-slate-900">
                    <div className="h-1/2 bg-indigo-100 dark:bg-slate-800 flex items-center justify-center p-6 transition-all duration-500 group-hover:h-1/3">
                        <img src="https://cdn-icons-png.flaticon.com/512/2586/2586488.png" alt="Headphones" className="h-full object-contain drop-shadow-xl transform group-hover:scale-75 transition-transform duration-500" />
                    </div>
                    <div className="p-6 h-1/2 flex flex-col justify-between transition-all duration-500 group-hover:h-2/3 bg-white dark:bg-slate-900">
                        <div>
                            <h4 className="text-xl font-bold text-slate-800 dark:text-white">Wireless Headphones</h4>
                            <p className="text-slate-500 text-sm mt-1">Premium noise cancellation</p>
                        </div>

                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                                Experience crystal clear sound with our latest noise cancelling technology. 30-hour battery life.
                            </p>
                            <div className="flex items-center justify-between">
                                <span className="text-2xl font-bold text-indigo-600">$299</span>
                                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Pricing Card */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Pricing Card</h3>
                <div className="relative p-8 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-500 shadow-2xl transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                        POPULAR
                    </div>
                    <h4 className="text-lg font-medium text-slate-500 uppercase tracking-wide mb-2">Pro Plan</h4>
                    <div className="flex items-baseline mb-6">
                        <span className="text-4xl font-bold text-slate-800 dark:text-white">$49</span>
                        <span className="text-slate-500 ml-2">/month</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                        {[1, 2, 3, 4].map((i) => (
                            <li key={i} className="flex items-center text-slate-600 dark:text-slate-300">
                                <Check className="w-5 h-5 text-green-500 mr-3" />
                                <span>Premium feature access</span>
                            </li>
                        ))}
                    </ul>
                    <button className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30">
                        Get Started
                    </button>
                </div>
            </div>

            {/* 5. Chat UI Card */}
            <div className="space-y-4 md:col-span-2 lg:col-span-1">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Chat UI</h3>
                <div className="w-full max-w-sm mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-800">
                    <div className="bg-indigo-600 p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">JD</div>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-indigo-600"></div>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm">John Doe</h4>
                                <p className="text-indigo-200 text-xs">Online now</p>
                            </div>
                        </div>
                        <div className="flex gap-2 text-white/80">
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                        </div>
                    </div>
                    <div className="p-4 h-64 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-950">
                        <div className="flex justify-start">
                            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] text-sm text-slate-600 dark:text-slate-300">
                                Hey! How's the project coming along?
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <div className="bg-indigo-600 p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[80%] text-sm text-white">
                                It's going great! Just adding the final touches to the CSS effects.
                            </div>
                        </div>
                        <div className="flex justify-start">
                            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] text-sm text-slate-600 dark:text-slate-300">
                                Awesome! Can't wait to see it.
                            </div>
                        </div>
                    </div>
                    <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex gap-2">
                            <input type="text" placeholder="Type a message..." className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                            <button className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors">
                                <Check size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* 6. Music Player Card */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Music Player</h3>
                <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-2xl w-full max-w-sm mx-auto relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                    <div className="relative z-10">
                        <div className="flex justify-between items-center mb-6">
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                            <span className="text-xs font-bold tracking-widest uppercase text-white/50">Playing Now</span>
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                            </div>
                        </div>

                        <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-[0_0_40px_rgba(139,92,246,0.5)] mb-8 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                            <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center">
                                <div className="w-4 h-4 rounded-full bg-white"></div>
                            </div>
                        </div>

                        <div className="text-center mb-8">
                            <h4 className="text-2xl font-bold mb-1">Midnight City</h4>
                            <p className="text-white/50 text-sm">M83 - Hurry Up, We're Dreaming</p>
                        </div>

                        <div className="mb-8">
                            <div className="flex justify-between text-xs text-white/50 mb-2">
                                <span>1:24</span>
                                <span>4:03</span>
                            </div>
                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-white w-1/3 rounded-full relative">
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg"></div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center px-4">
                            <svg className="w-6 h-6 text-white/50 hover:text-white cursor-pointer transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                            <svg className="w-8 h-8 text-white hover:text-indigo-400 cursor-pointer transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M11 19l-9-7 9-7v14zm11-14l-9 7 9 7v-14z"></path></svg>
                            <div className="w-16 h-16 rounded-full bg-white text-slate-900 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-lg shadow-white/20">
                                <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg>
                            </div>
                            <svg className="w-8 h-8 text-white hover:text-indigo-400 cursor-pointer transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M4 5v14l9-7-9-7zm11 0v14l9-7-9-7z"></path></svg>
                            <svg className="w-6 h-6 text-white/50 hover:text-white cursor-pointer transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

