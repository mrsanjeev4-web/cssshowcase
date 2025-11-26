"use client";

export default function CSSAnimationsDemo() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* 1. Loading Spinners */}
            <div className="space-y-6">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">CSS Loaders</h3>
                <div className="flex flex-wrap gap-8 items-center justify-center p-8 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">

                    {/* Spinner 1 */}
                    <div className="w-12 h-12 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>

                    {/* Spinner 2 */}
                    <div className="relative w-12 h-12">
                        <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                    </div>

                    {/* Pulsing Circles */}
                    <div className="relative flex items-center justify-center w-12 h-12">
                        <div className="absolute w-full h-full bg-indigo-500 rounded-full opacity-75 animate-ping"></div>
                        <div className="relative w-3 h-3 bg-indigo-600 rounded-full"></div>
                    </div>

                    {/* Bouncing Balls */}
                    <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce"></div>
                    </div>

                </div>
            </div>

            {/* 2. Skeleton Loading */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Skeleton Loading</h3>
                <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-sm mx-auto">
                    <div className="animate-pulse flex space-x-4">
                        <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-10 w-10"></div>
                        <div className="flex-1 space-y-6 py-1">
                            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                            <div className="space-y-3">
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded col-span-2"></div>
                                    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded col-span-1"></div>
                                </div>
                                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Typewriter Effect */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Typewriter Text</h3>
                <div className="p-8 bg-slate-900 rounded-xl flex items-center justify-center">
                    <div className="w-max">
                        <h1 className="animate-typing overflow-hidden whitespace-nowrap border-r-4 border-r-white pr-5 text-2xl text-white font-mono">
                            Hello World! I am typing...
                        </h1>
                    </div>
                </div>
            </div>

            {/* 4. Wave Animation */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Wave Animation</h3>
                <div className="relative h-40 bg-indigo-600 rounded-xl overflow-hidden flex items-center justify-center">
                    <h2 className="text-white text-3xl font-bold z-10">Ocean</h2>
                    <div className="absolute bottom-0 left-0 w-[200%] h-full opacity-30 animate-wave bg-white rounded-[40%] transform translate-y-[60%]"></div>
                    <div className="absolute bottom-0 left-0 w-[200%] h-full opacity-30 animate-wave [animation-delay:-5s] bg-white rounded-[45%] transform translate-y-[65%]"></div>
                </div>
            </div>

            {/* 5. Animated Progress Bars */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Progress Bars</h3>
                <div className="space-y-6">

                    {/* Bar 1: Striped */}
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 overflow-hidden">
                        <div className="bg-indigo-600 h-4 rounded-full w-[75%] relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/30 w-full h-full animate-[shimmer_2s_infinite_linear] bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]"></div>
                        </div>
                    </div>

                    {/* Bar 2: Gradient Flow */}
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 overflow-hidden">
                        <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 h-4 rounded-full w-[60%] animate-[gradient-xy_3s_ease_infinite] bg-[length:200%_200%]"></div>
                    </div>

                    {/* Bar 3: Indeterminate */}
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-blue-600 h-1.5 rounded-full w-1/3 animate-[indeterminate_1.5s_infinite_ease-in-out] origin-left"></div>
                    </div>

                </div>
            </div>

            {/* 6. Infinite Marquee */}
            <div className="space-y-4 md:col-span-2">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Infinite Marquee</h3>
                <div className="relative flex overflow-x-hidden bg-slate-100 dark:bg-slate-800 py-8 rounded-xl">
                    <div className="animate-marquee whitespace-nowrap flex gap-12 items-center">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <span key={i} className="text-2xl font-bold text-slate-400 dark:text-slate-500 uppercase">
                                Brand Logo {i}
                            </span>
                        ))}
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <span key={`dup-${i}`} className="text-2xl font-bold text-slate-400 dark:text-slate-500 uppercase">
                                Brand Logo {i}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* 7. Blob Animation */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Morphing Blob</h3>
                <div className="flex items-center justify-center h-64 bg-slate-900 rounded-xl overflow-hidden relative">
                    <div className="w-48 h-48 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-morph blur-md opacity-80"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-white font-bold text-xl z-10">Morphing</span>
                    </div>
                </div>
            </div>

        </div>
    );
}
