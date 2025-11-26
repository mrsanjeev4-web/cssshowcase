import Creative from "@/components/sections/Creative";

export default function Lab() {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4 text-slate-900 dark:text-slate-50">Creative Lab</h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        A playground for experimental CSS effects and interactive components.
                    </p>
                </div>
                <Creative />
            </div>
        </div>
    );
}
