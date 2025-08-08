import React from "react";

const Footer = () => {
  return (
    <footer className="backdrop-blur-lg bg-gradient-to-r from-blue-500/40 via-indigo-500/30 to-purple-500/40 dark:from-gray-900/80 dark:via-gray-800/60 dark:to-gray-900/80 border-t border-indigo-400 dark:border-indigo-700 py-8 mt-10 shadow-xl">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/80 text-sm mb-4 md:mb-0 drop-shadow-lg">
            9 {new Date().getFullYear()} WealthManager. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-indigo-200 hover:text-white font-semibold transition duration-200 text-sm">Terms</a>
            <a href="#" className="text-indigo-200 hover:text-white font-semibold transition duration-200 text-sm">Privacy</a>
            <a href="#" className="text-indigo-200 hover:text-white font-semibold transition duration-200 text-sm">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;