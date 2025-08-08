import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { name: "Dashboard", href: "#" },
    { name: "Portfolio", href: "#" },
    { name: "Insights", href: "#" },
    { name: "Reports", href: "#" },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden border-b border-indigo-400/50 dark:border-indigo-700/50 shadow-lg"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/40 via-purple-500/30 to-blue-500/40 dark:from-gray-900/90 dark:via-gray-800/70 dark:to-gray-900/90 backdrop-blur-lg"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-indigo-500/10 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex items-center space-x-3"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ 
                repeat: Infinity,
                duration: 8,
                ease: "linear"
              }}
              className="w-10 h-10"
            >
              <svg className="w-full h-full text-indigo-400 drop-shadow-lg" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" strokeWidth="2" stroke="url(#grad1)" />
                <path 
                  stroke="url(#grad2)" 
                  strokeWidth="2" 
                  strokeLinecap="round"
                  d="M12 3a9 9 0 0 1 4.5 16.794"
                />
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="24" y2="24">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                  <linearGradient id="grad2" x1="0" y1="0" x2="24" y2="0">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-bold text-white tracking-tight drop-shadow-lg"
            >
              WealthManager
            </motion.span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ 
                  y: -2,
                  color: "#A5B4FC"
                }}
                className="text-white/90 hover:text-indigo-300 font-medium transition-all duration-200 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-400 group-hover:w-full transition-all duration-300"></span>
              </motion.a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2 rounded-lg focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-6 flex flex-col items-end space-y-1.5">
              <motion.span
                animate={{
                  width: isMenuOpen ? "100%" : "100%",
                  transform: isMenuOpen ? "rotate(45deg) translateY(8px)" : "rotate(0)"
                }}
                className="block h-0.5 bg-white rounded-full"
              ></motion.span>
              <motion.span
                animate={{
                  width: isMenuOpen ? "0%" : "80%",
                  opacity: isMenuOpen ? 0 : 1
                }}
                className="block h-0.5 bg-white rounded-full"
              ></motion.span>
              <motion.span
                animate={{
                  width: isMenuOpen ? "100%" : "60%",
                  transform: isMenuOpen ? "rotate(-45deg) translateY(-8px)" : "rotate(0)"
                }}
                className="block h-0.5 bg-white rounded-full"
              ></motion.span>
            </div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <nav className="flex flex-col space-y-4 py-4">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="text-white/90 hover:text-indigo-300 font-medium py-2 px-4 rounded-lg hover:bg-white/10 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};