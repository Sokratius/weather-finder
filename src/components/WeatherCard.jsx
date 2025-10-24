import React from "react";

export default function WeatherCard({ weather }) {
  const { name, main, weather: info } = weather;
  const { temp, feels_like, humidity } = main;
  const { description, icon } = info[0];

  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={description}
      />
      <h3>{Math.round(temp)}°C</h3>
      <p>{description}</p>
      <p>Feels like: {Math.round(feels_like)}°C</p>
      <p>Humidity: {humidity}%</p>
    </div>
  );
}
