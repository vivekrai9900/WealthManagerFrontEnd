import axios from 'axios';

export const API_BASE = import.meta.env.VITE_API_URL;

export const fetchSummary = async () => {
  const res = await axios.get(`${API_BASE}/api/portfolio/summary`);
  return res.data;
};

export const fetchHoldings = async () => {
  const res = await axios.get(`${API_BASE}/api/portfolio/holdings`);
  return res.data;
};

export const fetchAllocation = async () => {
  const res = await axios.get(`${API_BASE}/api/portfolio/allocation`);
  return res.data;
};

export const fetchPerformance = async () => {
  const res = await axios.get(`${API_BASE}/api/portfolio/performance`);
  return res.data;
};
