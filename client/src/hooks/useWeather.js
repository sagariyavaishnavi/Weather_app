import { useState, useCallback } from 'react';
import axios from 'axios';

export const useWeather = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = useCallback(async (city) => {
    if (!city.trim()) return;
    
    setLoading(true);
    setError(null);
    setData(null);
    
    try {
      const response = await axios.get(`http://localhost:3000/api/weather?city=${city}`);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchWeather };
};
