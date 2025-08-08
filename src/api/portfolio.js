import axios from 'axios';

const API_BASE = 'http://localhost:8000/api/portfolio';

export const fetchSummary = async () => {
  const res = await axios.get(`${API_BASE}/summary`);
  return res.data;
};

export const fetchHoldings = async () => {
  const res = await axios.get(`${API_BASE}/holdings`);
  return res.data;
};

export const fetchAllocation = async () => {
  const res = await axios.get(`${API_BASE}/allocation`);
  return res.data;
};

export const fetchPerformance = async () => {
  const res = await axios.get(`${API_BASE}/performance`);
  return res.data;
};
