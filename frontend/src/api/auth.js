import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';
// const API_URL = 'https://tassc-backend.onrender.com'; when backend is live

export const register = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  return response.data;
};

export const login = async (userData) => {
  const response = await axios.post(`${API_URL}/login`, userData);
  return response.data;
};
