"use client";

import { useState } from "react";
import { Eye, EyeOff, Check, X, Mail, Lock } from "lucide-react";

export default function InputsFormsDemo() {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [isShake, setIsShake] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== "secret") {
            setIsShake(true);
            setTimeout(() => setIsShake(false), 500);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* 1. Floating Label Input */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Floating Label</h3>
                <div className="relative pt-4">
                    <input
                        type="text"
                        id="floating_input"
                        className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-transparent rounded-lg border-1 border-slate-300 appearance-none dark:text-white dark:border-slate-600 dark:focus:border-indigo-500 focus:outline-none focus:ring-0 focus:border-indigo-600 peer"
                        placeholder=" "
                    />
                    <label
                        htmlFor="floating_input"
                        className="absolute text-sm text-slate-500 dark:text-slate-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-slate-900 px-2 peer-focus:px-2 peer-focus:text-indigo-600 peer-focus:dark:text-indigo-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1"
                    >
                        Username
                    </label>
                </div>
            </div>

            {/* 2. Focus Glow & Validation */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Focus Glow & Validation</h3>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <Mail className="w-5 h-5 text-slate-500" />
                    </div>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`block w-full p-4 pl-10 text-sm text-slate-900 border rounded-lg bg-slate-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 transition-shadow duration-300 focus:shadow-[0_0_15px_rgba(59,130,246,0.5)] ${email.includes("@") && email.includes(".") ? "border-green-500 focus:border-green-500" : ""
                            }`}
                        placeholder="name@example.com"
                    />
                    {email.length > 0 && (
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                            {email.includes("@") && email.includes(".") ? (
                                <Check className="w-5 h-5 text-green-500 animate-bounce" />
                            ) : (
                                <X className="w-5 h-5 text-red-500" />
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* 3. Animated Password Toggle & Shake */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Password Toggle & Shake</h3>
                <form onSubmit={handleLogin} className="space-y-4">
                    <div className={`relative ${isShake ? "animate-shake" : ""}`}>
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <Lock className="w-5 h-5 text-slate-500" />
                        </div>
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="block w-full p-4 pl-10 pr-12 text-sm text-slate-900 border border-slate-300 rounded-lg bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                            placeholder="Password (try 'secret')"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-indigo-600 transition-colors"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                    <button
                        type="submit"
                        className="w-full px-5 py-2.5 text-sm font-medium text-white bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:outline-none focus:ring-indigo-300 rounded-lg text-center dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:focus:ring-indigo-800 transition-all active:scale-95"
                    >
                        Login
                    </button>
                </form>
            </div>

            {/* 4. Search Input Expand */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Expandable Search</h3>
                <div className="flex justify-start">
                    <div className="relative group">
                        <input
                            type="text"
                            className="w-12 h-12 text-slate-900 dark:text-white bg-transparent border-2 border-slate-300 dark:border-slate-600 rounded-full pl-10 pr-4 focus:w-64 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 transition-all duration-500 cursor-pointer focus:cursor-text outline-none"
                            placeholder="Search..."
                        />
                        <svg
                            className="w-5 h-5 text-slate-500 absolute left-3.5 top-3.5 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                </div>
            </div>

            {/* 5. Star Rating System */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Star Rating</h3>
                <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            className="group relative focus:outline-none"
                        >
                            <svg
                                className="w-10 h-10 text-slate-300 transition-colors duration-200 hover:text-yellow-400 peer-hover:text-yellow-400 group-hover:text-yellow-400"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                        </button>
                    ))}
                    <span className="ml-2 text-sm text-slate-500">Hover to rate</span>
                </div>
                <style jsx>{`
          button:hover ~ button svg {
            color: #cbd5e1; /* slate-300 */
          }
          /* This logic is a bit tricky with pure CSS sibling selectors for "previous siblings", 
             usually we use flex-row-reverse or React state. 
             Since this is a demo, let's use a simple React state version for correctness or just CSS hover on parent.
             Actually, let's use the flex-row-reverse trick for pure CSS "previous siblings" effect.
          */
        `}</style>
                <div className="flex flex-row-reverse justify-end gap-2 group/rating">
                    {[5, 4, 3, 2, 1].map((star) => (
                        <button key={star} className="peer group focus:outline-none">
                            <svg
                                className="w-10 h-10 text-slate-300 peer-hover:text-yellow-400 hover:text-yellow-400 transition-colors"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                        </button>
                    ))}
                </div>
            </div>

            {/* 6. OTP Input */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">OTP Verification</h3>
                <div className="flex gap-2 justify-center">
                    {[1, 2, 3, 4].map((i) => (
                        <input
                            key={i}
                            type="text"
                            maxLength={1}
                            className="w-12 h-14 text-center text-2xl font-bold rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all"
                            placeholder="•"
                        />
                    ))}
                </div>
            </div>

        </div>
    );
}
