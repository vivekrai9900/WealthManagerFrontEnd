import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { usePortfolioPerformance } from "../hooks/usePortfolioData";
import { Skeleton } from "./Skeleton";
import { motion, AnimatePresence } from "framer-motion";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 text-sm backdrop-blur-sm"
      >
        <p className="font-bold text-indigo-600 dark:text-indigo-400 mb-2">
          {label}
        </p>
        <div className="space-y-2">
          {payload.map((entry) => (
            <div
              key={entry.dataKey}
              className="flex items-center justify-between"
            >
              <div className="flex items-center">
                <span
                  className="inline-block w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: entry.color }}
                ></span>
                <span className="text-gray-600 dark:text-gray-300">
                  {entry.name === "nifty50" ? "Nifty 50" : capitalize(entry.name)}
                </span>
              </div>
              <span className="font-medium">
                {new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: "INR",
                  minimumFractionDigits: 0,
                }).format(entry.value)}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }
  return null;
};

const PerformanceReturnsCard = ({ asset, values }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white/80 dark:bg-gray-700/80 p-4 rounded-xl border border-gray-200 dark:border-gray-600 backdrop-blur-sm"
    >
      <motion.div
        animate={{
          scale: isHovered ? 1.05 : 1,
        }}
      >
        <h3 className="font-semibold mb-3 text-gray-800 dark:text-gray-200 flex items-center">
          <span className="w-3 h-3 rounded-full mr-2" style={{
            backgroundColor: 
              asset === "portfolio" ? "#6366F1" :
              asset === "nifty50" ? "#10B981" : "#F59E0B"
          }}></span>
          {asset === "nifty50" ? "Nifty 50" : capitalize(asset)}
        </h3>
        <div className="space-y-2 text-sm">
          {Object.entries(values).map(([period, value]) => (
            <div key={period} className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">
                {capitalize(period.replace("months", " month").replace("month", " month"))}:
              </span>
              <span
                className={`font-medium ${
                  value >= 0
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {value >= 0 ? "+" : ""}
                {value}%
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const PerformanceChart = () => {
  const { data, isLoading, error } = usePortfolioPerformance();
  const [isHovered, setIsHovered] = useState(false);

  if (error) return <ErrorBox message="Failed to load performance data" />;

  if (isLoading) return <Skeleton className="h-96 rounded-xl" />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.005 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 mb-10 backdrop-blur-sm relative overflow-hidden"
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

      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center">
        <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 rounded-full w-8 h-8 flex items-center justify-center mr-3">
          📈
        </span>
        Portfolio Performance vs Benchmarks
      </h2>

      <div className="h-96 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data.timeline}
            margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#A78BFA"
              strokeOpacity={0.2}
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickMargin={12}
              tickFormatter={(value) =>
                new Date(value).toLocaleDateString("en-IN", {
                  month: "short",
                  year: "2-digit",
                })
              }
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickMargin={12}
              tickFormatter={(value) =>
                new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: "INR",
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0,
                }).format(value / 1000) + "K"
              }
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: 20 }}
              formatter={(value) =>
                value === "nifty50" ? "Nifty 50" : capitalize(value)
              }
            />
            <Line
              type="monotone"
              dataKey="portfolio"
              name="Portfolio"
              stroke="#6366F1"
              strokeWidth={3}
              dot={{ r: 2 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
              animationDuration={1000}
              animationEasing="ease-out"
            />
            <Line
              type="monotone"
              dataKey="nifty50"
              name="Nifty 50"
              stroke="#10B981"
              strokeWidth={3}
              dot={{ r: 2 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
              animationDuration={1200}
              animationEasing="ease-out"
            />
            <Line
              type="monotone"
              dataKey="gold"
              name="Gold"
              stroke="#F59E0B"
              strokeWidth={3}
              dot={{ r: 2 }}
              activeDot={{ r: 6, strokeWidth: 2 }}
              animationDuration={1400}
              animationEasing="ease-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Object.entries(data.returns).map(([asset, values]) => (
          <PerformanceReturnsCard
            key={asset}
            asset={asset}
            values={values}
          />
        ))}
      </div>
    </motion.div>
  );
};

PerformanceReturnsCard.propTypes = {
  asset: PropTypes.string.isRequired,
  values: PropTypes.object.isRequired,
};

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default PerformanceChart;