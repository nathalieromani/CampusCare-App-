import axios from 'axios';

// IMPORTANT: Change this to your computer's IP address
// Find IP: In terminal type 'ipconfig' - look for IPv4 Address
// Example: 'http://192.168.1.100:5000/api'
const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// ============ ISSUE APIS ============

// Get all issues
export const getIssues = async () => {
  const response = await api.get('/issues');
  return response.data;
};

// Get single issue
export const getIssue = async (id) => {
  const response = await api.get(`/issues/${id}`);
  return response.data;
};

// Create issue
export const createIssue = async (issueData) => {
  const response = await api.post('/issues', issueData);
  return response.data;
};

// Update issue status
export const updateIssueStatus = async (id, status) => {
  const response = await api.put(`/issues/${id}/status`, { status });
  return response.data;
};

// Delete issue
export const deleteIssue = async (id) => {
  const response = await api.delete(`/issues/${id}`);
  return response.data;
};

// Add comment
export const addComment = async (id, content) => {
  const response = await api.post(`/issues/${id}/comments`, { content });
  return response.data;
};

// ============ AUTH APIS (to add later) ============

export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export default api;