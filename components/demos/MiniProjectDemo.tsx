"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";

export default function MiniProjectDemo() {
    return (
        <div className="bg-slate-50 dark:bg-slate-950 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">

            {/* Hero Section */}
            <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 z-0"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0"></div>

                <div className="relative z-10 text-center px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-6"
                    >
                        Creative Vision
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl text-slate-300 max-w-2xl mx-auto mb-8"
                    >
                        We build digital experiences that blend art with technology.
                    </motion.p>
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    >
                        Get Started
                    </motion.button>
                </div>

                {/* Floating Shapes */}
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 left-20 w-20 h-20 bg-purple-500/30 rounded-full blur-xl"
                />
                <motion.div
                    animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-20 right-20 w-32 h-32 bg-indigo-500/30 rounded-full blur-xl"
                />
            </section>

            {/* Features Section (Cards) */}
            <section className="py-20 px-4 md:px-12">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Our Services</h2>
                    <div className="w-20 h-1 bg-indigo-600 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "UI Design", desc: "Crafting beautiful interfaces.", color: "from-pink-500 to-rose-500" },
                        { title: "Development", desc: "Building robust applications.", color: "from-purple-500 to-indigo-500" },
                        { title: "Marketing", desc: "Growing your audience.", color: "from-blue-500 to-cyan-500" },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg group relative overflow-hidden"
                        >
                            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${item.color} opacity-10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500`} />
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3 relative z-10">{item.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 relative z-10">{item.desc}</p>
                            <div className="mt-6 flex items-center text-indigo-600 font-medium cursor-pointer group-hover:gap-2 transition-all">
                                Learn more <ArrowRight className="w-4 h-4 ml-1" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Portfolio Section (Grid & Hover) */}
            <section className="py-20 bg-slate-100 dark:bg-slate-900 px-4 md:px-12">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Latest Work</h2>
                    <p className="text-slate-600 dark:text-slate-400">Check out our recent projects.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="group relative h-64 rounded-xl overflow-hidden cursor-pointer">
                            <img
                                src={`https://images.unsplash.com/photo-${1550000000000 + i * 100000}?auto=format&fit=crop&w=600&q=80`}
                                alt={`Project ${i}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4 text-center">
                                <h4 className="text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Project {i}</h4>
                                <p className="text-sm text-slate-300 mt-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">Web Design / Branding</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact Section (Form) */}
            <section className="py-20 px-4 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Get in Touch</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-8">
                            Ready to start your next project? We'd love to hear from you.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                                    <Mail size={20} />
                                </div>
                                <span>hello@creative.com</span>
                            </div>
                            <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                                    <Phone size={20} />
                                </div>
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                                    <MapPin size={20} />
                                </div>
                                <span>123 Design Street, Creative City</span>
                            </div>
                        </div>
                    </div>

                    <form className="space-y-4 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <input type="text" placeholder="Name" className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border-none focus:ring-2 focus:ring-indigo-500 transition-all" />
                            </div>
                            <div className="relative">
                                <input type="email" placeholder="Email" className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border-none focus:ring-2 focus:ring-indigo-500 transition-all" />
                            </div>
                        </div>
                        <textarea placeholder="Message" rows={4} className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border-none focus:ring-2 focus:ring-indigo-500 transition-all"></textarea>
                        <button className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-500/30">
                            Send Message
                        </button>
                    </form>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-white py-8 text-center border-t border-slate-800">
                <p className="opacity-50">&copy; 2025 Lumina Design Studio. All rights reserved.</p>
            </footer>

        </div>
    );
}
