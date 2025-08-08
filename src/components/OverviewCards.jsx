import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { usePortfolioSummary } from "../hooks/usePortfolioData";
import { Skeleton } from "./Skeleton";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

const AnimatedNumber = ({ value, isCurrency = false, duration = 1.5 }) => {
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(isCurrency ? '₹0' : '0');

  useEffect(() => {
    const controls = animate(count, value, {
      duration: duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (isCurrency) {
          setDisplayValue(
            '₹' + new Intl.NumberFormat("en-IN", {
              maximumFractionDigits: 0
            }).format(Math.floor(latest))
          );
        } else {
          setDisplayValue(Math.floor(latest).toString());
        }
      }
    });
    return controls.stop;
  }, [value, duration, isCurrency]);

  return <span>{displayValue}</span>;
};

const StatCard = ({ label, value, color, isLoading, delay = 0, animateNumbers = true }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!isLoading && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isLoading, hasAnimated]);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-24 rounded-2xl"
      >
        <Skeleton className="h-full rounded-2xl" />
      </motion.div>
    );
  }

  const renderValue = () => {
    if (typeof value === 'string' || typeof value === 'number') {
      if (animateNumbers && hasAnimated) {
        if (value.toString().startsWith('₹')) {
          const numValue = parseFloat(value.toString().replace(/[^0-9.-]+/g,""));
          return <AnimatedNumber value={numValue} isCurrency />;
        } else if (value.toString().endsWith('%')) {
          const numValue = parseFloat(value);
          return (
            <>
              <AnimatedNumber value={numValue} duration={1} />
              <span>%</span>
            </>
          );
        } else if (!isNaN(value)) {
          return <AnimatedNumber value={Number(value)} />;
        }
      }
      return value;
    }
    return value;
  };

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
      <motion.div
        animate={{
          background: isHovered
            ? "linear-gradient(135deg, rgba(99,102,241,0.3) 0%, rgba(59,130,246,0.3) 50%, rgba(16,185,129,0.3) 100%)"
            : "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(59,130,246,0.2) 50%, rgba(16,185,129,0.2) 100%)",
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 rounded-2xl backdrop-blur-sm border border-gray-200 dark:border-gray-700"
      />
      
      <motion.div
        animate={{
          opacity: isHovered ? 0.4 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-indigo-500/30 rounded-2xl blur-md"
      />

      <div className="relative p-6 h-full flex flex-col justify-center">
        <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
          {label}
        </div>
        <motion.div
          animate={{ 
            scale: isHovered ? 1.05 : 1,
            x: isHovered ? 5 : 0
          }}
          transition={{ type: "spring", stiffness: 500 }}
          className={`text-3xl font-bold ${color}`}
        >
          {renderValue()}
        </motion.div>
        
        <motion.div
          animate={{ 
            width: isHovered ? "100%" : "0%",
            opacity: isHovered ? 1 : 0.7
          }}
          transition={{ duration: 0.3 }}
          className={`h-0.5 mt-2 ${color.replace('text', 'bg')} bg-opacity-50`}
        />
      </div>
    </motion.div>
  );
};

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
    PropTypes.node
  ]).isRequired,
  color: PropTypes.string.isRequired,
  isLoading: PropTypes.bool,
  delay: PropTypes.number,
  animateNumbers: PropTypes.bool,
};

const ErrorBox = ({ message }) => (
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
    {message}
  </div>
);

ErrorBox.propTypes = {
  message: PropTypes.string.isRequired,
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

  const getTrendIcon = (value) => {
    if (value >= 0) {
      return (
        <motion.span 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="ml-2"
        >
          ↗️
        </motion.span>
      );
    }
    return (
      <motion.span 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="ml-2"
      >
        ↘️
      </motion.span>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        label="Total Portfolio Value"
        value={data ? formatCurrency(data.totalValue) : "₹0"}
        color="text-blue-600 dark:text-blue-300"
        isLoading={isLoading}
        delay={0}
      />
      <StatCard
        label="Total Gain/Loss"
        value={data ? (
          <div className="flex items-center">
            <span>{formatCurrency(data.totalGainLoss)}</span>
            {getTrendIcon(data.totalGainLoss)}
          </div>
        ) : "₹0"}
        color={data?.totalGainLoss >= 0 ? "text-green-600 dark:text-green-300" : "text-red-600 dark:text-red-300"}
        isLoading={isLoading}
        delay={1}
      />
      <StatCard
        label="Gain/Loss %"
        value={data ? (
          <div className="flex items-center">
            <span>{data.totalGainLossPercent.toFixed(2)}%</span>
            {getTrendIcon(data.totalGainLossPercent)}
          </div>
        ) : "0%"}
        color={data?.totalGainLossPercent >= 0 ? "text-green-600 dark:text-green-300" : "text-red-600 dark:text-red-300"}
        isLoading={isLoading}
        delay={2}
      />
      <StatCard
        label="Total Holdings"
        value={data ? data.totalHolding : "0"}
        color="text-gray-700 dark:text-gray-200"
        isLoading={isLoading}
        delay={3}
      />
    </div>
  );
};

export default OverviewCards;