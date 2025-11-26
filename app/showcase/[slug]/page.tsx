import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import HoverEffectsDemo from "@/components/demos/HoverEffectsDemo";
import ImageEffectsDemo from "@/components/demos/ImageEffectsDemo";
import CardsUIDemo from "@/components/demos/CardsUIDemo";
import InputsFormsDemo from "@/components/demos/InputsFormsDemo";
import CSSAnimationsDemo from "@/components/demos/CSSAnimationsDemo";
import LayoutsDemo from "@/components/demos/LayoutsDemo";
import ScrollAnimationsDemo from "@/components/demos/ScrollAnimationsDemo";
import CreativeEffectsDemo from "@/components/demos/CreativeEffectsDemo";
import NavbarDemo from "@/components/demos/NavbarDemo";
import MiniProjectDemo from "@/components/demos/MiniProjectDemo";

const showcaseData = {
    "hover-effects": {
        title: "Hover Effects",
        description: "Explore various hover animations including zoom, blur, tilt, and shimmer.",
    },
    "image-effects": {
        title: "Image Effects",
        description: "Creative image transitions, glassmorphism, and reveal animations.",
    },
    "cards-ui": {
        title: "Cards & UI Components",
        description: "Modern card designs including Neumorphism, Glassmorphism, and more.",
    },
    "inputs-forms": {
        title: "Input & Password Effects",
        description: "Interactive form elements with floating labels, toggles, and validation animations.",
    },
    "css-animations": {
        title: "CSS Animations",
        description: "Pure CSS animations for loaders, skeletons, and text effects.",
    },
    "layouts": {
        title: "Layout Concepts",
        description: "Advanced layout techniques using Grid, Flexbox, and Masonry.",
    },
    "scroll-animations": {
        title: "Scroll Animations",
        description: "Engaging scroll-triggered animations and parallax effects.",
    },
    "creative-effects": {
        title: "Creative Effects",
        description: "Unique visual effects using clip-paths, morphing shapes, and gradients.",
    },
    "navbar": {
        title: "Responsive Navbar",
        description: "Adaptive navigation menus with smooth transitions and mobile support.",
    },
    "mini-project": {
        title: "Mini Project: Effects Gallery",
        description: "A comprehensive gallery combining multiple effects into a cohesive single-page experience.",
    },
};

export function generateStaticParams() {
    return Object.keys(showcaseData).map((slug) => ({
        slug,
    }));
}

export default async function ShowcasePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const data = showcaseData[slug as keyof typeof showcaseData];

    if (!data) {
        notFound();
    }

    return (
        <main className="min-h-screen p-8 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-7xl mx-auto">
                <Link
                    href="/"
                    className="inline-flex items-center text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-8 transition-colors"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Showcase
                </Link>

                <header className="mb-12">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">{data.title}</h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400">{data.description}</p>
                </header>

                <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 min-h-[400px]">
                    {slug === "hover-effects" && <HoverEffectsDemo />}
                    {slug === "image-effects" && <ImageEffectsDemo />}
                    {slug === "cards-ui" && <CardsUIDemo />}
                    {slug === "inputs-forms" && <InputsFormsDemo />}
                    {slug === "css-animations" && <CSSAnimationsDemo />}
                    {slug === "layouts" && <LayoutsDemo />}
                    {slug === "scroll-animations" && <ScrollAnimationsDemo />}
                    {slug === "creative-effects" && <CreativeEffectsDemo />}
                    {slug === "navbar" && <NavbarDemo />}
                    {slug === "mini-project" && <MiniProjectDemo />}

                    {!["hover-effects", "image-effects", "cards-ui", "inputs-forms", "css-animations", "layouts", "scroll-animations", "creative-effects", "navbar", "mini-project"].includes(slug) && (
                        <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                            <p className="text-lg mb-2">Demo for {data.title} is under construction.</p>
                            <p className="text-sm">Check back soon!</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
