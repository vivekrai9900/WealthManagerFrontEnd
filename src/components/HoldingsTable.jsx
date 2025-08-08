import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";
import { usePortfolioHoldings } from "../hooks/usePortfolioData";
import { Skeleton } from "./Skeleton";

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
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
          Your Holdings
        </h2>
        <div className="w-full sm:w-64">
          <div className="relative">
            <input
              type="text"
              placeholder="Search holdings..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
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
        </div>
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
            {sortedData.map((holding, index) => (
              <tr
                key={`${holding.symbol}-${index}`}
                className="hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                  {holding.symbol}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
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
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {formatCurrency(holding.value)}
                </td>
                <td
                  className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                    holding.gainLoss >= 0
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {formatCurrency(holding.gainLoss)} (
                  {formatPercentage(holding.gainLossPercent)})
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedData.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No holdings match your search criteria
        </div>
      )}
    </div>
  );
};

const TableHeader = ({ title, sortKey, sortConfig, requestSort }) => {
  const getSortIndicator = () => {
    if (sortConfig.key !== sortKey) return null;
    return sortConfig.direction === "ascending" ? "↑" : "↓";
  };

  return (
    <th
      scope="col"
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
      onClick={() => requestSort(sortKey)}
    >
      <div className="flex items-center">
        {title}
        <span className="ml-1">{getSortIndicator()}</span>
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