import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const links = [
    { name: "Terms", href: "#" },
    { name: "Privacy", href: "#" },
    { name: "Contact", href: "#" },
    { name: "GitHub", href: "#" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden border-t border-indigo-400/50 dark:border-indigo-700/50 py-8 mt-20"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-indigo-500/15 to-purple-500/20 dark:from-gray-900/80 dark:via-gray-800/60 dark:to-gray-900/80 backdrop-blur-lg"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-indigo-500/5 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Copyright */}
          <motion.p 
            whileHover={{ scale: 1.02 }}
            className="text-white/80 text-sm mb-4 md:mb-0 flex items-center"
          >
            <span className="mr-2">©</span>
            {currentYear} WealthManager
            <span className="mx-1">·</span>
            All rights reserved
          </motion.p>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -2,
                  color: "rgba(255, 255, 255, 1)"
                }}
                className="text-indigo-200/90 hover:text-white font-medium transition-all duration-200 text-sm"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Social links */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mt-6 space-x-4"
        >
          {[
            { icon: "twitter", href: "#" },
            { icon: "github", href: "#" },
            { icon: "linkedin", href: "#" },
          ].map((social) => (
            <motion.a
              key={social.icon}
              href={social.href}
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center backdrop-blur-sm"
              aria-label={social.icon}
            >
              <span className="text-white/80 hover:text-white text-lg">
                {social.icon === "twitter" && "𝕏"}
                {social.icon === "github" && "⎔"}
                {social.icon === "linkedin" && "Ⓛ"}
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* Made with love */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-white/50 mt-6"
        >
          Made with ❤️ for investors
        </motion.p>
      </div>
    </motion.footer>
  );
};

export default Footer;