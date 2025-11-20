import { useState, useEffect } from "react";
import { getWeatherByCity } from "../utils/api";

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  // ✅ useEffect para cargar historial desde localStorage al iniciar la app
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(saved);
  }, []); // <-- el array vacío significa "solo al montar"

  const addToHistory = (city) => {
    const updated = [city, ...history.filter(c => c !== city)].slice(0, 5);
    setHistory(updated);
    localStorage.setItem("history", JSON.stringify(updated));
  };

  const fetchWeather = async (city) => {
    try {
      setLoading(true);
      setError(null);

      const data = await getWeatherByCity(city);
      setWeather(data);

      addToHistory(city);

    } catch (err) {
      setError("No se encontró la ciudad.");
    } finally {
      setLoading(false);
    }
  };

  return { weather, loading, error, history, fetchWeather };
}
