import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";

import "./App.css";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;


export default function App() {
  const [city, setCity] = useState("Almaty");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=en`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (newCity) => {
    setCity(newCity);
    fetchWeather(newCity);
  };

  return (
    <div
      className={`app ${
        weather ? weather.weather[0].main.toLowerCase() : "default"
      }`}
    >
      <div className="container">
        <h1>🌤️ Weather Finder</h1>
        <SearchBar onSearch={handleSearch} />
        {loading && <p className="status">Loading...</p>}
        {error && <ErrorMessage message={error} />}
        {weather && !loading && !error && <WeatherCard weather={weather} />}
      </div>
    </div>
  );
}
