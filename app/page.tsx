import Link from "next/link";
import ShowcaseGrid from "@/components/sections/ShowcaseGrid";

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-24 bg-slate-50 dark:bg-slate-950">
            <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
                <h1 className="text-4xl font-bold text-center lg:text-left bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600 mb-8 lg:mb-0">
                    Lumina Design Studio
                </h1>
            </div>

            <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-to-br before:from-transparent before:to-blue-700 before:opacity-10 before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-to-t after:from-sky-900 after:via-[#0141ff] after:opacity-40 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px] z-[-1]">
                <div className="text-center">
                    <h2 className="text-2xl md:text-4xl font-bold text-slate-800 dark:text-slate-200 mb-4">
                        Elevating Digital Experiences
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
                        We craft immersive web interfaces with cutting-edge CSS and interactive design.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link
                            href="/lab"
                            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                        >
                            Explore Creative Lab
                        </Link>
                        <Link
                            href="/contact"
                            className="px-6 py-3 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </div>

            <ShowcaseGrid />
        </main>
    );
}
