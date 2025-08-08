import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";
import { usePortfolioHoldings } from "../hooks/usePortfolioData";
import { Skeleton } from "./Skeleton";
import { motion, AnimatePresence } from "framer-motion";

const HoldingsTable = () => {
  const { data, isLoading, error } = usePortfolioHoldings();
  const [query, setQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const filteredData = useMemo(() => {
    if (!data) return [];
    return data.filter(
      (h) =>
        h.name.toLowerCase().includes(query.toLowerCase()) ||
        h.symbol.toLowerCase().includes(query.toLowerCase())
    );
  }, [data, query]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;

    return [...filteredData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === "ascending" ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === "ascending" ? 1 : -1;
      }
      return 0;
    });
  }, [filteredData, sortConfig]);

  const formatCurrency = (val) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);

  const formatPercentage = (val) =>
    `${val >= 0 ? "+" : ""}${val.toFixed(2)}%`;

  if (error) return <ErrorBox message="Failed to load holdings data" />;

  if (isLoading) return <Skeleton className="h-64 rounded-xl" />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 mb-8 backdrop-blur-sm"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <motion.h2 
          whileHover={{ scale: 1.01 }}
          className="text-xl font-bold text-gray-800 dark:text-white flex items-center"
        >
          <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 rounded-full w-8 h-8 flex items-center justify-center mr-3">
            📊
          </span>
          Your Holdings
        </motion.h2>
        
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="w-full sm:w-64"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Search holdings..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700/80 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white transition-all duration-200"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <TableHeader
                title="Symbol"
                sortKey="symbol"
                sortConfig={sortConfig}
                requestSort={requestSort}
              />
              <TableHeader
                title="Name"
                sortKey="name"
                sortConfig={sortConfig}
                requestSort={requestSort}
              />
              <TableHeader
                title="Qty"
                sortKey="quantity"
                sortConfig={sortConfig}
                requestSort={requestSort}
              />
              <TableHeader
                title="Avg Price"
                sortKey="avgPrice"
                sortConfig={sortConfig}
                requestSort={requestSort}
              />
              <TableHeader
                title="Current Price"
                sortKey="currentPrice"
                sortConfig={sortConfig}
                requestSort={requestSort}
              />
              <TableHeader
                title="Value"
                sortKey="value"
                sortConfig={sortConfig}
                requestSort={requestSort}
              />
              <TableHeader
                title="Gain/Loss"
                sortKey="gainLossPercent"
                sortConfig={sortConfig}
                requestSort={requestSort}
              />
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
            <AnimatePresence>
              {sortedData.map((holding, index) => (
                <motion.tr
                  key={`${holding.symbol}-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {holding.symbol}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {holding.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {holding.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {formatCurrency(holding.avgPrice)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {formatCurrency(holding.currentPrice)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-700 dark:text-gray-200">
                    {formatCurrency(holding.value)}
                  </td>
                  <td
                    className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                      holding.gainLoss >= 0
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    <div className="flex items-center">
                      {formatCurrency(holding.gainLoss)}
                      <span className="ml-1 text-xs opacity-80">
                        ({formatPercentage(holding.gainLossPercent)})
                      </span>
                      {holding.gainLoss >= 0 ? (
                        <svg
                          className="w-4 h-4 ml-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 15l7-7 7 7"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-4 h-4 ml-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {sortedData.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-gray-500 dark:text-gray-400"
        >
          <svg
            className="w-12 h-12 mx-auto text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="mt-2">No holdings match your search criteria</p>
          <p className="text-sm mt-1">Try adjusting your search query</p>
        </motion.div>
      )}
    </motion.div>
  );
};

const TableHeader = ({ title, sortKey, sortConfig, requestSort }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getSortIndicator = () => {
    if (sortConfig.key !== sortKey) {
      return isHovered ? (
        <svg
          className="w-3 h-3 ml-1 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
          />
        </svg>
      ) : null;
    }
    return sortConfig.direction === "ascending" ? (
      <svg
        className="w-3 h-3 ml-1 text-indigo-500 dark:text-indigo-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 15l7-7 7 7"
        />
      </svg>
    ) : (
      <svg
        className="w-3 h-3 ml-1 text-indigo-500 dark:text-indigo-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 9l-7 7-7-7"
        />
      </svg>
    );
  };

  return (
    <th
      scope="col"
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-150"
      onClick={() => requestSort(sortKey)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center">
        {title}
        {getSortIndicator()}
      </div>
    </th>
  );
};

TableHeader.propTypes = {
  title: PropTypes.string.isRequired,
  sortKey: PropTypes.string.isRequired,
  sortConfig: PropTypes.object.isRequired,
  requestSort: PropTypes.func.isRequired,
};

export default HoldingsTable;