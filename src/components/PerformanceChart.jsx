import React from "react";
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

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 text-sm">
        <p className="font-semibold mb-1">{label}</p>
        {payload.map((entry) => (
          <p
            key={entry.dataKey}
            className="flex items-center"
            style={{ color: entry.color }}
          >
            <span className="inline-block w-2 h-2 rounded-full mr-2 bg-current"></span>
            {entry.name}:{" "}
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              minimumFractionDigits: 0,
            }).format(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};


function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const PerformanceReturns = ({ returns }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
      {Object.entries(returns).map(([asset, values]) => (
        <div
          key={asset}
          className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600"
        >
          <h3 className="font-semibold capitalize mb-2 text-gray-800 dark:text-gray-200">
            {asset === "nifty50" ? "Nifty 50" : asset}
          </h3>
          <div className="space-y-1 text-sm">
            <p className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">1 Month:</span>
              <span
                className={`font-medium ${
                  values["1month"] >= 0
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {values["1month"] >= 0 ? "+" : ""}
                {values["1month"]}%
              </span>
            </p>
            <p className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">3 Months:</span>
              <span
                className={`font-medium ${
                  values["3months"] >= 0
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {values["3months"] >= 0 ? "+" : ""}
                {values["3months"]}%
              </span>
            </p>
            <p className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">1 Year:</span>
              <span
                className={`font-medium ${
                  values["1year"] >= 0
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}
              >
                {values["1year"] >= 0 ? "+" : ""}
                {values["1year"]}%
              </span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export const PerformanceChart = () => {
  const { data, isLoading, error } = usePortfolioPerformance();

  if (error) return <ErrorBox message="Failed to load performance data" />;

  if (isLoading) return <Skeleton className="h-96 rounded-xl" />;

  return (
    <div className="backdrop-blur-lg bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-blue-500/30 dark:from-gray-900/80 dark:via-gray-800/60 dark:to-gray-900/80 p-8 rounded-3xl shadow-2xl border border-indigo-300 dark:border-indigo-700 mb-10 transition-all hover:scale-[1.01]">
      <h2 className="text-2xl font-extrabold mb-6 text-white drop-shadow-lg tracking-wide">
        Portfolio Performance vs Benchmarks
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={data.timeline}
          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#A78BFA"
            strokeOpacity={0.3}
          />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 14, fill: '#A78BFA' }}
            tickMargin={12}
            tickFormatter={(value) =>
              new Date(value).toLocaleDateString("en-IN", {
                month: "short",
                year: "2-digit",
              })
            }
          />
          <YAxis
            tick={{ fontSize: 14, fill: '#A78BFA' }}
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
            dot={{ r: 4 }}
            activeDot={{ r: 7 }}
          />
          <Line
            type="monotone"
            dataKey="nifty50"
            name="Nifty 50"
            stroke="#10B981"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 7 }}
          />
          <Line
            type="monotone"
            dataKey="gold"
            name="Gold"
            stroke="#F59E0B"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <PerformanceReturns returns={data.returns} />
    </div>
  );
};

PerformanceReturns.propTypes = {
  returns: PropTypes.object.isRequired,
};

export default PerformanceChart;