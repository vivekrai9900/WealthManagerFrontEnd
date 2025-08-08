import React from "react";

export const Header = () => {
  return (
    <header className="backdrop-blur-lg bg-gradient-to-r from-indigo-500/60 via-purple-500/40 to-blue-500/60 dark:from-gray-900/80 dark:via-gray-800/60 dark:to-gray-900/80 shadow-xl border-b border-indigo-400 dark:border-indigo-700">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <svg className="w-10 h-10 text-indigo-400 drop-shadow-lg animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" strokeWidth="2" stroke="url(#grad1)" />
            <defs>
              <linearGradient id="grad1" x1="0" y1="0" x2="24" y2="24">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-2xl font-extrabold text-white tracking-wide drop-shadow-lg">
            WealthManager.online
          </span>
        </div>
        <nav className="hidden md:flex space-x-10">
          <a href="#" className="text-white/80 hover:text-indigo-300 font-semibold transition duration-200">Dashboard</a>
          <a href="#" className="text-white/80 hover:text-indigo-300 font-semibold transition duration-200">Portfolio</a>
          <a href="#" className="text-white/80 hover:text-indigo-300 font-semibold transition duration-200">Insights</a>
        </nav>
      </div>
    </header>
  );
};