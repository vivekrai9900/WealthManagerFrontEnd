import React from "react";
import PropTypes from "prop-types";
import { usePortfolioSummary } from "../hooks/usePortfolioData";
import { Skeleton } from "./Skeleton";

const StatCard = ({ label, value, color, isLoading }) => {
  if (isLoading) return <Skeleton className="h-24 rounded-2xl" />;

  return (
    <div className="p-6 rounded-2xl shadow-xl border border-indigo-300 bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-blue-500/30 dark:from-gray-900/80 dark:via-gray-800/60 dark:to-gray-900/80 transition-all hover:scale-105 hover:shadow-2xl backdrop-blur-lg">
      <div className="text-sm font-semibold text-white/80 drop-shadow-lg mb-1">{label}</div>
      <div className={`text-3xl font-extrabold mt-2 text-white drop-shadow-lg ${color}`}>{value}</div>
    </div>
  );
};

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  color: PropTypes.string.isRequired,
  isLoading: PropTypes.bool,
};

export const OverviewCards = () => {
  const { data, isLoading, error } = usePortfolioSummary();

  if (error) return <ErrorBox message="Failed to load portfolio summary" />;

  const formatCurrency = (val) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      <StatCard
        label="Total Portfolio Value"
        value={data ? formatCurrency(data.totalValue) : "₹0"}
        color="text-blue-600 dark:text-blue-400"
        isLoading={isLoading}
      />
      <StatCard
        label="Total Gain/Loss"
        value={data ? formatCurrency(data.totalGainLoss) : "₹0"}
        color={data?.totalGainLoss >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}
        isLoading={isLoading}
      />
      <StatCard
        label="Gain/Loss %"
        value={data ? `${data.totalGainLossPercent.toFixed(2)}%` : "0%"}
        color={data?.totalGainLossPercent >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}
        isLoading={isLoading}
      />
      <StatCard
        label="Total Holdings"
        value={data ? data.totalHolding : "0"}
        color="text-gray-800 dark:text-gray-200"
        isLoading={isLoading}
      />
    </div>
  );
};

export default OverviewCards;