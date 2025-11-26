"use client";

import { motion } from "framer-motion";

export default function Layouts() {
    return (
        <section id="layouts" className="py-20 border-t border-slate-200 dark:border-slate-800">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-orange-500">
                    Layout Concepts
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Responsive grids, masonry layouts, and split-screen designs.
                </p>
            </div>

            <div className="space-y-20">

                {/* 1. Masonry Grid (CSS Columns) */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200">CSS Masonry Grid</h3>
                    <div className="columns-1 md:columns-3 gap-6 space-y-6 px-4">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div key={item} className={`break-inside-avoid rounded-xl overflow-hidden shadow-lg ${item % 2 === 0 ? 'h-64' : 'h-48'}`}>
                                <img
                                    src={`https://picsum.photos/seed/${item + 10}/400/${item % 2 === 0 ? '600' : '400'}`}
                                    alt="Masonry Item"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* 2. Split Screen Layout */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200">Split Screen</h3>
                    <div className="flex flex-col md:flex-row h-[500px] w-full overflow-hidden rounded-3xl">
                        <div className="group relative w-full md:w-1/2 h-1/2 md:h-full transition-all duration-500 hover:w-full md:hover:w-[60%] z-10">
                            <div className="absolute inset-0 bg-indigo-600 flex items-center justify-center">
                                <h4 className="text-4xl font-bold text-white">Designer</h4>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop"
                                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-opacity"
                                alt="Designer"
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-indigo-600 transition-colors">
                                    View Portfolio
                                </button>
                            </div>
                        </div>

                        <div className="group relative w-full md:w-1/2 h-1/2 md:h-full transition-all duration-500 hover:w-full md:hover:w-[60%] z-10">
                            <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                                <h4 className="text-4xl font-bold text-white">Developer</h4>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
                                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-opacity"
                                alt="Developer"
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-slate-900 transition-colors">
                                    View Projects
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Bento Grid */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200">Bento Grid</h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-4 md:grid-rows-3 gap-4 h-[600px] px-4">
                        <div className="md:col-span-2 md:row-span-2 rounded-3xl bg-slate-100 dark:bg-slate-900 p-8 flex flex-col justify-between hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-blue-500"></div>
                            <h4 className="text-2xl font-bold">Main Feature</h4>
                        </div>
                        <div className="md:col-span-1 md:row-span-1 rounded-3xl bg-pink-100 dark:bg-pink-900/20 p-6 flex items-center justify-center hover:scale-95 transition-transform">
                            <span className="text-4xl">🚀</span>
                        </div>
                        <div className="md:col-span-1 md:row-span-2 rounded-3xl bg-purple-100 dark:bg-purple-900/20 p-6 flex flex-col items-center justify-center gap-4">
                            <div className="w-full h-32 bg-purple-200 dark:bg-purple-800 rounded-xl"></div>
                            <p className="font-bold">Stats</p>
                        </div>
                        <div className="md:col-span-1 md:row-span-1 rounded-3xl bg-yellow-100 dark:bg-yellow-900/20 p-6 flex items-center justify-center hover:scale-95 transition-transform">
                            <span className="text-4xl">⚡</span>
                        </div>
                        <div className="md:col-span-2 md:row-span-1 rounded-3xl bg-green-100 dark:bg-green-900/20 p-6 flex items-center gap-4">
                            <div className="w-16 h-16 bg-green-500 rounded-full"></div>
                            <div>
                                <h4 className="font-bold text-lg">Team Members</h4>
                                <div className="flex -space-x-2 mt-2">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white"></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="md:col-span-2 md:row-span-1 rounded-3xl bg-slate-800 text-white p-8 flex items-center justify-between">
                            <h4 className="text-xl font-bold">Join the Community</h4>
                            <button className="px-6 py-2 bg-white text-slate-900 rounded-full font-bold">Join Now</button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
