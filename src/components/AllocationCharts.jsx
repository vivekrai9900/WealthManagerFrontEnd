import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolioAllocation } from "../hooks/usePortfolioData";
import { Skeleton } from "./Skeleton";

const COLORS = [
  "#6366F1",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#3B82F6",
  "#8B5CF6",
  "#14B8A6",
  "#F97316",
  "#6B7280",
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2 }}
        className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 text-sm backdrop-blur-sm"
      >
        <p className="font-bold text-indigo-600 dark:text-indigo-400">
          {data.name}
        </p>
        <div className="mt-2 space-y-1">
          <p className="text-gray-600 dark:text-gray-300">
            <span className="font-medium">Value:</span>{" "}
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              minimumFractionDigits: 0,
            }).format(data.value)}
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            <span className="font-medium">Allocation:</span>{" "}
            {(data.percent * 100).toFixed(1)}%
          </p>
        </div>
      </motion.div>
    );
  }
  return null;
};

const AllocationChart = ({ title, data, isLoading }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-full"
      >
        <Skeleton className="h-80 rounded-2xl" />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative bg-white/80 dark:bg-gray-800/80 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 h-full backdrop-blur-sm overflow-hidden"
    >
      {/* Animated background gradient */}
      <motion.div
        animate={{
          background: [
            "linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(59,130,246,0.1) 50%, rgba(16,185,129,0.1) 100%)",
            "linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(16,185,129,0.1) 50%, rgba(59,130,246,0.1) 100%)",
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute inset-0 -z-10"
      />
      
      {/* Glow effect on hover */}
      <motion.div
        animate={{
          opacity: isHovered ? 0.8 : 0,
          scale: isHovered ? 1.2 : 1,
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-indigo-500/10 dark:bg-indigo-400/10 rounded-2xl blur-xl -z-10"
      />

      <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white flex items-center">
        <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 rounded-full w-8 h-8 flex items-center justify-center mr-3">
          {title.includes("Sector") ? "🏭" : "📊"}
        </span>
        {title}
      </h2>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              labelLine={false}
              animationBegin={200}
              animationDuration={1000}
              animationEasing="ease-out"
              onMouseEnter={onPieEnter}
              onMouseLeave={onPieLeave}
              activeIndex={activeIndex}
              activeShape={{
                innerRadius: 70,
                outerRadius: 100,
                paddingAngle: 5,
              }}
            >
              {data?.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  stroke="transparent"
                  strokeWidth={activeIndex === index ? 2 : 0}
                />
              ))}
            </Pie>
            <Tooltip
              content={<CustomTooltip />}
              wrapperStyle={{ zIndex: 100 }}
            />
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              height={40}
              wrapperStyle={{
                fontSize: "0.85rem",
                color: "#6B7280",
              }}
              formatter={(value, entry, index) => (
                <span className="text-gray-600 dark:text-gray-300">
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Floating labels for better visibility */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none text-center"
          >
            <div className="bg-white dark:bg-gray-700 px-3 py-1 rounded-full shadow-sm">
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300">
                {(data[activeIndex].percent * 100).toFixed(1)}%
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const AllocationCharts = () => {
  const { data, isLoading, error } = usePortfolioAllocation();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  if (error) return <ErrorBox message="Failed to load allocation data" />;

  const sectorData = data
    ? Object.entries(data.bySector).map(([name, { value }]) => ({
        name,
        value,
        percent: value / data.totalValue,
      }))
    : [];

  const marketCapData = data
    ? Object.entries(data.byMarketCap).map(([name, { value }]) => ({
        name,
        value,
        percent: value / data.totalValue,
      }))
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10 px-4">
      <AnimatePresence>
        {isMounted && (
          <>
            <AllocationChart
              title="Sector Allocation"
              data={sectorData}
              isLoading={isLoading}
            />
            <AllocationChart
              title="Market Cap Allocation"
              data={marketCapData}
              isLoading={isLoading}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

AllocationChart.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.array.isRequired,
  isLoading: PropTypes.bool,
};

export default AllocationCharts;