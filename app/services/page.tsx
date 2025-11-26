export default function Services() {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-slate-900 dark:text-slate-50">Our Services</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                        <h2 className="text-2xl font-semibold mb-4 text-slate-800 dark:text-slate-200">Web Design</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Custom UI/UX design tailored to your brand identity.
                        </p>
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                        <h2 className="text-2xl font-semibold mb-4 text-slate-800 dark:text-slate-200">Development</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Frontend and backend development using the latest technologies.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
