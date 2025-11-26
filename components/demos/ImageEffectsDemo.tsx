"use client";

export default function ImageEffectsDemo() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* 1. B&W to Color */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">B&W to Color</h3>
                <div className="overflow-hidden rounded-xl cursor-pointer group relative h-64 w-full">
                    <img
                        src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="City Street"
                        className="h-full w-full object-cover filter grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                    />
                </div>
            </div>

            {/* 2. Glassmorphism on Image */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Glassmorphism Overlay</h3>
                <div className="relative overflow-hidden rounded-xl h-64 w-full group">
                    <img
                        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Abstract"
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-white/10 backdrop-blur-md border-t border-white/20 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex flex-col justify-center">
                        <h4 className="text-white text-xl font-bold">Glass Effect</h4>
                        <p className="text-white/80 text-sm mt-2">Modern frosted glass aesthetic using backdrop-blur.</p>
                    </div>
                </div>
            </div>

            {/* 3. Image Flip (Front/Back) */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Flip Card</h3>
                <div className="group h-64 w-full perspective-1000">
                    <div className="relative h-full w-full transition-all duration-700 transform-style-3d group-hover:rotate-y-180">
                        {/* Front */}
                        <div className="absolute inset-0 backface-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1515462277126-2dd0c162007a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Front"
                                className="h-full w-full object-cover rounded-xl"
                            />
                            <div className="absolute inset-0 bg-black/20 rounded-xl flex items-center justify-center">
                                <span className="text-white font-bold text-lg border-2 border-white px-4 py-2 rounded">Hover to Flip</span>
                            </div>
                        </div>
                        {/* Back */}
                        <div className="absolute inset-0 h-full w-full rounded-xl bg-slate-800 p-8 text-white rotate-y-180 backface-hidden flex flex-col items-center justify-center text-center">
                            <h4 className="text-2xl font-bold mb-2">Hidden Content</h4>
                            <p className="text-slate-300">Great for revealing extra details or specifications.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Image Reveal Mask */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Circle Reveal</h3>
                <div className="relative h-64 w-full rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 group">
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                        <span className="text-slate-500 font-medium">Hover me</span>
                    </div>
                    <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Portrait"
                        className="absolute inset-0 h-full w-full object-cover transition-all duration-700 clip-circle-0 group-hover:clip-circle-full z-20"
                    />
                </div>
            </div>

            {/* 5. Glitch Effect */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Glitch Effect</h3>
                <div className="relative h-64 w-full group overflow-hidden rounded-xl bg-black">
                    <img
                        src="https://images.unsplash.com/photo-1535905557558-afc4877a26fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Cyberpunk"
                        className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-red-500 mix-blend-screen opacity-0 group-hover:animate-glitch-1"></div>
                    <div className="absolute inset-0 bg-blue-500 mix-blend-screen opacity-0 group-hover:animate-glitch-2"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h4 className="text-4xl font-bold text-white tracking-widest uppercase mix-blend-difference group-hover:animate-pulse">Cyber</h4>
                    </div>
                </div>
            </div>

        </div>
    );
}

