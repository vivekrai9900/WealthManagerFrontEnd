import React, { useState } from "react";
import PropTypes from "prop-types";
import { usePortfolioSummary } from "../hooks/usePortfolioData";
import { Skeleton } from "./Skeleton";
import { motion, AnimatePresence } from "framer-motion";

const PerformerCard = ({ title, performer, isPositive, isLoading, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-full rounded-2xl"
      >
        <Skeleton className="h-full rounded-2xl" />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      whileHover={{ scale: 1.03 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative h-full overflow-hidden"
    >
      {/* Card background with animated gradient */}
      <motion.div
        animate={{
          background: isHovered
            ? "linear-gradient(135deg, rgba(99,102,241,0.3) 0%, rgba(59,130,246,0.3) 50%, rgba(16,185,129,0.3) 100%)"
            : "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(59,130,246,0.2) 50%, rgba(16,185,129,0.2) 100%)",
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 rounded-2xl backdrop-blur-sm border border-gray-200 dark:border-gray-700"
      />
      
      {/* Glow effect on hover */}
      <motion.div
        animate={{
          opacity: isHovered ? 0.4 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-indigo-500/30 rounded-2xl blur-md"
      />

      <div className="relative p-6 h-full flex flex-col">
        <h3 className="text-lg font-bold mb-4 text-white flex items-center">
          <span className={`w-3 h-3 rounded-full mr-2 ${isPositive ? 'bg-green-400' : 'bg-red-400'}`}></span>
          {title}
        </h3>
        
        {performer ? (
          <motion.div
            animate={{ 
              scale: isHovered ? 1.02 : 1,
              x: isHovered ? 5 : 0
            }}
            className="mt-auto"
          >
            <p className={`text-xl font-bold mb-1 ${isPositive ? "text-green-400" : "text-red-400"}`}>
              {performer.name} <span className="opacity-70">({performer.symbol})</span>
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/80">
                {isPositive ? "Gain" : "Loss"}
              </span>
              <span className={`text-lg font-semibold ${isPositive ? "text-green-400" : "text-red-400"}`}>
                {performer.gainPercent >= 0 ? "+" : ""}
                {performer.gainPercent.toFixed(2)}%
              </span>
            </div>
          </motion.div>
        ) : (
          <p className="text-white/60 mt-auto">No data available</p>
        )}
      </div>
    </motion.div>
  );
};

const MetricCard = ({ title, value, description, isLoading, customValueClass, icon, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-full rounded-2xl"
      >
        <Skeleton className="h-full rounded-2xl" />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      whileHover={{ scale: 1.03 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative h-full overflow-hidden"
    >
      {/* Card background with animated gradient */}
      <motion.div
        animate={{
          background: isHovered
            ? "linear-gradient(135deg, rgba(99,102,241,0.3) 0%, rgba(59,130,246,0.3) 50%, rgba(16,185,129,0.3) 100%)"
            : "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(59,130,246,0.2) 50%, rgba(16,185,129,0.2) 100%)",
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 rounded-2xl backdrop-blur-sm border border-gray-200 dark:border-gray-700"
      />
      
      {/* Glow effect on hover */}
      <motion.div
        animate={{
          opacity: isHovered ? 0.4 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-indigo-500/30 rounded-2xl blur-md"
      />

      <div className="relative p-6 h-full flex flex-col">
        <div className="flex items-center mb-4">
          {icon && (
            <div className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 rounded-full w-8 h-8 flex items-center justify-center mr-3">
              {icon}
            </div>
          )}
          <h3 className="text-lg font-bold text-white">
            {title}
          </h3>
        </div>
        
        <motion.div
          animate={{ 
            scale: isHovered ? 1.05 : 1,
          }}
          className="mt-auto"
        >
          <p className={`text-2xl font-extrabold mb-2 ${customValueClass || "text-white"}`}>
            {value}
          </p>
          {description && (
            <p className="text-sm text-white/80">{description}</p>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

const getDiversificationColor = (score) => {
  if (score >= 8) return "text-green-400";
  if (score >= 5) return "text-yellow-400";
  return "text-red-400";
};

const getRiskColor = (riskLevel) => {
  switch (riskLevel?.toLowerCase()) {
    case "low":
      return "text-green-400";
    case "moderate":
      return "text-yellow-400";
    case "high":
      return "text-red-400";
    default:
      return "text-gray-400";
  }
};

export const TopPerformers = () => {
  const { data, isLoading, error } = usePortfolioSummary();

  if (error) return <ErrorBox message="Failed to load performance data" />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      <PerformerCard
        title="Best Performer"
        performer={data?.topPerformer}
        isPositive={true}
        isLoading={isLoading}
        delay={0}
      />
      <PerformerCard
        title="Worst Performer"
        performer={data?.worstPerformer}
        isPositive={false}
        isLoading={isLoading}
        delay={1}
      />
      <MetricCard
        title="Diversification Score"
        value={data ? `${data.diversificationScore}/10` : "N/A"}
        description="Higher is better"
        isLoading={isLoading}
        customValueClass={getDiversificationColor(data?.diversificationScore)}
        icon="🧩"
        delay={2}
      />
      <MetricCard
        title="Risk Level"
        value={data?.riskLevel || "N/A"}
        description="Based on portfolio composition"
        isLoading={isLoading}
        customValueClass={getRiskColor(data?.riskLevel)}
        icon="⚠️"
        delay={3}
      />
    </div>
  );
};

PerformerCard.propTypes = {
  title: PropTypes.string.isRequired,
  performer: PropTypes.object,
  isPositive: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool,
  delay: PropTypes.number,
};

MetricCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.string,
  description: PropTypes.string,
  isLoading: PropTypes.bool,
  customValueClass: PropTypes.string,
  icon: PropTypes.node,
  delay: PropTypes.number,
};

export default TopPerformers;