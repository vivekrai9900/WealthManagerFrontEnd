import { useState, useEffect } from "react";
import {
  fetchHoldings,
  fetchAllocation,
  fetchPerformance,
  fetchSummary,
} from "../api/portfolio";

export const usePortfolioHoldings = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const response = await fetchHoldings();
        setData(response);
      } catch (err) {
        setError(err.message || "Failed to fetch holdings data");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return { data, isLoading, error };
};

export const usePortfolioAllocation = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const response = await fetchAllocation();
        setData(response);
      } catch (err) {
        setError(err.message || "Failed to fetch allocation data");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return { data, isLoading, error };
};

export const usePortfolioPerformance = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const response = await fetchPerformance();
        setData(response);
      } catch (err) {
        setError(err.message || "Failed to fetch performance data");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return { data, isLoading, error };
};

export const usePortfolioSummary = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const response = await fetchSummary();
        setData(response);

        console.log("📊 Summary data loaded:", response);
      } catch (err) {
        setError(err.message || "Failed to fetch summary data");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return { data, isLoading, error };
};