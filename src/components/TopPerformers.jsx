import React from "react";
import PropTypes from "prop-types";
import { usePortfolioSummary } from "../hooks/usePortfolioData";
import { Skeleton } from "./Skeleton";

const PerformerCard = ({ title, performer, isPositive, isLoading }) => {
  if (isLoading) return <Skeleton className="h-full rounded-2xl" />;

  return (
    <div className="backdrop-blur-lg bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-blue-500/30 dark:from-gray-900/80 dark:via-gray-800/60 dark:to-gray-900/80 p-6 rounded-2xl shadow-2xl border border-indigo-300 dark:border-indigo-700 h-full transition-all hover:scale-105">
      <h3 className="text-lg font-extrabold mb-4 text-white drop-shadow-lg tracking-wide">
        {title}
      </h3>
      {performer ? (
        <>
          <p
            className={`text-xl font-bold mb-2 ${
              isPositive ? "text-green-400" : "text-red-400"
            } drop-shadow-lg`}
          >
            {performer.name} <span className="opacity-70">({performer.symbol})</span>
          </p>
          <p className="text-sm text-white/80">
            {isPositive ? "Gain" : "Loss"}: {" "}
            <span
              className={`font-semibold ${
                isPositive ? "text-green-400" : "text-red-400"
              } drop-shadow-lg`}
            >
              {performer.gainPercent >= 0 ? "+" : ""}
              {performer.gainPercent.toFixed(2)}%
            </span>
          </p>
        </>
      ) : (
        <p className="text-white/60">No data available</p>
      )}
    </div>
  );
};

const MetricCard = ({ title, value, description, isLoading }) => {
  if (isLoading) return <Skeleton className="h-full rounded-2xl" />;

  return (
    <div className="backdrop-blur-lg bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-blue-500/30 dark:from-gray-900/80 dark:via-gray-800/60 dark:to-gray-900/80 p-6 rounded-2xl shadow-2xl border border-indigo-300 dark:border-indigo-700 h-full transition-all hover:scale-105">
      <h3 className="text-lg font-extrabold mb-4 text-white drop-shadow-lg tracking-wide">
        {title}
      </h3>
      <p className="text-2xl font-extrabold mb-2 text-white drop-shadow-lg">{value}</p>
      {description && (
        <p className="text-sm text-white/80">{description}</p>
      )}
    </div>
  );
};

export const TopPerformers = () => {
  const { data, isLoading, error } = usePortfolioSummary();

  if (error) return <ErrorBox message="Failed to load performance data" />;

  const getRiskColor = (riskLevel) => {
    switch (riskLevel?.toLowerCase()) {
      case "low":
        return "text-green-600 dark:text-green-400";
      case "moderate":
        return "text-yellow-600 dark:text-yellow-400";
      case "high":
        return "text-red-600 dark:text-red-400";
      default:
        return "text-gray-600 dark:text-gray-400";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
      <PerformerCard
        title="Best Performer"
        performer={data?.topPerformer}
        isPositive={true}
        isLoading={isLoading}
      />
      <PerformerCard
        title="Worst Performer"
        performer={data?.worstPerformer}
        isPositive={false}
        isLoading={isLoading}
      />
      <MetricCard
        title="Diversification Score"
        value={data ? `${data.diversificationScore}/10` : "N/A"}
        description="Higher is better"
        isLoading={isLoading}
      />
      <MetricCard
        title="Risk Level"
        value={data?.riskLevel || "N/A"}
        description="Based on portfolio composition"
        isLoading={isLoading}
        customValueClass={getRiskColor(data?.riskLevel)}
      />
    </div>
  );
};

PerformerCard.propTypes = {
  title: PropTypes.string.isRequired,
  performer: PropTypes.object,
  isPositive: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool,
};

MetricCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.string,
  description: PropTypes.string,
  isLoading: PropTypes.bool,
  customValueClass: PropTypes.string,
};

export default TopPerformers;