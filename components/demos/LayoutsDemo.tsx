"use client";

export default function LayoutsDemo() {
    return (
        <div className="space-y-16">

            {/* 1. Responsive Grid Gallery */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Responsive Grid Gallery</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="grid gap-4">
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                    </div>
                    <div className="grid gap-4">
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                    </div>
                    <div className="grid gap-4">
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1526925539332-aa3b66e35444?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1513584685908-2274653fa36f?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                    </div>
                    <div className="grid gap-4">
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                        <div>
                            <img className="h-auto max-w-full rounded-lg" src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=500&q=60" alt="" />
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Split Screen Layout */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Split Screen Hover</h3>
                <div className="relative flex flex-col md:flex-row h-96 w-full overflow-hidden rounded-xl">
                    <div className="relative flex-1 h-full bg-slate-800 group hover:flex-[2] transition-all duration-500 ease-in-out overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity duration-500" alt="Tech" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <h2 className="text-4xl font-bold text-white whitespace-nowrap">For Developers</h2>
                        </div>
                    </div>
                    <div className="relative flex-1 h-full bg-indigo-800 group hover:flex-[2] transition-all duration-500 ease-in-out overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity duration-500" alt="Design" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <h2 className="text-4xl font-bold text-white whitespace-nowrap">For Designers</h2>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Sticky Sections */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Sticky Scroll Sections (Scroll within box)</h3>
                <div className="h-96 overflow-y-scroll rounded-xl border border-slate-200 dark:border-slate-800 relative scroll-smooth">
                    <div className="sticky top-0 bg-indigo-600 text-white p-4 font-bold z-10 shadow-md">Section 1</div>
                    <div className="p-8 bg-slate-50 dark:bg-slate-900 min-h-[300px]">
                        <p className="mb-4">Content for section 1...</p>
                        <p>Scroll down to see the next sticky header.</p>
                    </div>

                    <div className="sticky top-0 bg-purple-600 text-white p-4 font-bold z-10 shadow-md">Section 2</div>
                    <div className="p-8 bg-slate-100 dark:bg-slate-800 min-h-[300px]">
                        <p className="mb-4">Content for section 2...</p>
                        <p>The header sticks to the top until the next section pushes it up.</p>
                    </div>

                    <div className="sticky top-0 bg-pink-600 text-white p-4 font-bold z-10 shadow-md">Section 3</div>
                    <div className="p-8 bg-slate-50 dark:bg-slate-900 min-h-[300px]">
                        <p className="mb-4">Content for section 3...</p>
                        <p>End of scrollable area.</p>
                    </div>
                </div>
            </div>

            {/* 4. Timeline UI */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Vertical Timeline</h3>
                <div className="relative border-l-2 border-indigo-200 dark:border-indigo-900 ml-3 space-y-8 pl-8 py-4">
                    {[
                        { title: "Project Started", date: "Jan 2025", desc: "Initial brainstorming and requirements gathering." },
                        { title: "Design Phase", date: "Feb 2025", desc: "Creating high-fidelity mockups and prototypes." },
                        { title: "Development", date: "Mar 2025", desc: "Building the core features and components." },
                        { title: "Launch", date: "Apr 2025", desc: "Deploying to production and marketing." },
                    ].map((item, i) => (
                        <div key={i} className="relative group">
                            <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border-4 border-indigo-600 group-hover:scale-125 transition-transform duration-300"></div>
                            <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-100 dark:border-slate-700 hover:shadow-lg transition-shadow">
                                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{item.date}</span>
                                <h4 className="text-lg font-bold text-slate-800 dark:text-white mt-1 mb-2">{item.title}</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 5. Accordion (FAQ) */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Smooth Accordion</h3>
                <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                        <details key={i} className="group bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 open:ring-2 open:ring-indigo-500/20 transition-all duration-300">
                            <summary className="flex items-center justify-between p-4 cursor-pointer font-medium text-slate-800 dark:text-slate-200 list-none">
                                <span>Question {i}: How does this work?</span>
                                <span className="transform group-open:rotate-180 transition-transform duration-300">
                                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </span>
                            </summary>
                            <div className="px-4 pb-4 text-slate-600 dark:text-slate-400 text-sm animate-slide-down">
                                This is the answer to question {i}. It uses the HTML details element with some CSS transitions for the icon and a keyframe animation for the content reveal.
                            </div>
                        </details>
                    ))}
                </div>
            </div>

        </div>
    );
}
