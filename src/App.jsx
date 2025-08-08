import { useEffect, useState } from "react";
import OverviewCards from "./components/OverviewCards";
import AllocationCharts from "./components/AllocationCharts";
import PerformanceChart from "./components/PerformanceChart";
import HoldingsTable from "./components/HoldingsTable";
import TopPerformers from "./components/TopPerformers";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for user's preferred color scheme
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'dark' : ''}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="flex-grow container mx-auto px-4 py-8 scroll-smooth">
  <div className="flex justify-between items-center mb-8">
    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
      Portfolio Analytics Dashboard
    </h1>
   
  </div>

  <div className="space-y-6">
    <div id="dashboard" className="card scroll-mt-20"><OverviewCards /></div>
    <div id="portfolio" className="card scroll-mt-20"><AllocationCharts /></div>
    <div id="reports" className="card scroll-mt-20"><PerformanceChart /></div>
    <div id="top-performers" className="card scroll-mt-20"><TopPerformers /></div>
    <div id="settings" className="card scroll-mt-20"><HoldingsTable /></div>
  </div>
</main>

      <Footer />
    </div>
  );
}

export default App;