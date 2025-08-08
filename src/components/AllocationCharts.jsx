import React from "react";
import PropTypes from "prop-types";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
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
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 text-sm">
        <p className="font-semibold">{data.name}</p>
        <p className="text-gray-600 dark:text-gray-300">
          Value:{" "}
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 0,
          }).format(data.value)}
        </p>
        <p className="text-gray-600 dark:text-gray-300">
          Allocation: {(data.percent * 100).toFixed(1)}%
        </p>
      </div>
    );
  }
  return null;
};

const AllocationChart = ({ title, data, isLoading }) => {
  if (isLoading) return <Skeleton className="h-80 rounded-2xl" />;

  return (
    <div className="backdrop-blur-lg bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-blue-500/30 dark:from-gray-900/80 dark:via-gray-800/60 dark:to-gray-900/80 rounded-2xl p-7 shadow-2xl border border-indigo-300 dark:border-indigo-700 h-full transition-all hover:scale-105">
      <h2 className="text-xl font-extrabold mb-5 text-white drop-shadow-lg tracking-wide">
        {title}
      </h2>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={2}
            dataKey="value"
            label={({ name, percent }) =>
              `${name} (${(percent * 100).toFixed(1)}%)`
            }
            labelLine={false}
          >
            {data?.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            layout="horizontal"
            verticalAlign="bottom"
            height={40}
            wrapperStyle={{ fontSize: "1rem", color: '#A78BFA' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const AllocationCharts = () => {
  const { data, isLoading, error } = usePortfolioAllocation();

  console.log("📊 AllocationCharts mounted");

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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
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
    </div>
  );
};

AllocationChart.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.array.isRequired,
  isLoading: PropTypes.bool,
};

export default AllocationCharts;