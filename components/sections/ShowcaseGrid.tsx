"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Palette,
    Image as ImageIcon,
    Box,
    Lock,
    Sparkles,
    Layout,
    MoveVertical,
    Zap,
    Menu,
    Monitor
} from "lucide-react";

const showcaseItems = [
    {
        title: "Hover Effects",
        description: "Zoom, Blur, Tilt, Shimmer",
        slug: "hover-effects",
        icon: Palette,
        color: "from-pink-500 to-rose-500"
    },
    {
        title: "Image Effects",
        description: "Transitions, Glassmorphism, Reveal",
        slug: "image-effects",
        icon: ImageIcon,
        color: "from-purple-500 to-indigo-500"
    },
    {
        title: "Cards & UI",
        description: "Neumorphism, Glassmorphism, Pricing",
        slug: "cards-ui",
        icon: Box,
        color: "from-blue-500 to-cyan-500"
    },
    {
        title: "Inputs & Forms",
        description: "Floating labels, Toggles, Validation",
        slug: "inputs-forms",
        icon: Lock,
        color: "from-emerald-500 to-teal-500"
    },
    {
        title: "CSS Animations",
        description: "Loaders, Skeletons, Typewriter",
        slug: "css-animations",
        icon: Sparkles,
        color: "from-yellow-500 to-orange-500"
    },
    {
        title: "Layout Concepts",
        description: "Grid, Flexbox, Masonry",
        slug: "layouts",
        icon: Layout,
        color: "from-red-500 to-orange-500"
    },
    {
        title: "Scroll Animations",
        description: "Fade-in, Parallax, Slide-in",
        slug: "scroll-animations",
        icon: MoveVertical,
        color: "from-indigo-500 to-blue-500"
    },
    {
        title: "Creative Effects",
        description: "Clip-path, Morphing, Gradients",
        slug: "creative-effects",
        icon: Zap,
        color: "from-violet-500 to-purple-500"
    },
    {
        title: "Responsive Navbar",
        description: "Hamburger, Sliding, Sticky",
        slug: "navbar",
        icon: Menu,
        color: "from-fuchsia-500 to-pink-500"
    },
    {
        title: "Mini Project",
        description: "Full Page Effects Gallery",
        slug: "mini-project",
        icon: Monitor,
        color: "from-slate-700 to-slate-900"
    },
];

export default function ShowcaseGrid() {
    return (
        <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 mb-4">
                    CSS Creative Showcase
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
                    Explore a collection of advanced CSS effects, animations, and UI components designed to elevate your web projects.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {showcaseItems.map((item, index) => (
                    <Link href={`/showcase/${item.slug}`} key={item.slug}>
                        <motion.div
                            whileHover={{ y: -5, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="h-full p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden relative"
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} opacity-10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500`} />

                            <div className="relative z-10">
                                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                                    <item.icon size={24} />
                                </div>

                                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                    {item.title}
                                </h3>

                                <p className="text-slate-600 dark:text-slate-400 text-sm">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
