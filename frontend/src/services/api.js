// frontend/src/services/api.js
import axios from 'axios';

// Change this to match your backend server port (4000)
const API_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

export const searchProperties = async (searchParams) => {
  try {
    const response = await api.post('/api/properties/search', searchParams);
    if (response.data.success) {
      return response.data;
    } else {
      throw new Error(response.data.message || 'Failed to search properties');
    }
  } catch (error) {
    console.error('Error searching properties:', error);
    throw error;
  }
};

export const getLocationTrends = async (city) => {
  try {
    const response = await api.get(`/api/locations/${encodeURIComponent(city)}/trends`);
    if (response.data.success) {
      return response.data;
    } else {
      throw new Error(response.data.message || 'Failed to fetch location trends');
    }
  } catch (error) {
    console.error('Error fetching location trends:', error);
    throw error;
  }
};

export default api;