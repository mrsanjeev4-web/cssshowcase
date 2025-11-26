export default function Gallery() {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-slate-900 dark:text-slate-50">Project Gallery</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <div key={item} className="aspect-video bg-slate-200 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                            <span className="text-slate-400 dark:text-slate-600">Project {item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
