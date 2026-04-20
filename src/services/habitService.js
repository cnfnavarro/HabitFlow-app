import axios from 'axios';
import { getToken } from './authService';

const API_URL = 'http://localhost:5000/api/habits';

// Create axios instance with auth header
const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
});

// Get all habits for current user
export const getHabits = async () => {
  const response = await axios.get(API_URL, getAuthConfig());
  return response.data;
};

// Create a new habit
export const createHabit = async (habitData) => {
  const response = await axios.post(API_URL, habitData, getAuthConfig());
  return response.data;
};

// Update a habit
export const updateHabit = async (id, habitData) => {
  const response = await axios.put(`${API_URL}/${id}`, habitData, getAuthConfig());
  return response.data;
};

// Delete a habit
export const deleteHabit = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, getAuthConfig());
  return response.data;
};

// Toggle habit completion for today
export const toggleHabit = async (id) => {
  const response = await axios.patch(`${API_URL}/${id}/toggle`, {}, getAuthConfig());
  return response.data;
};
