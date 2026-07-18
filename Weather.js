import React, { useState } from "react";

const API_KEY = "c4ecb3c36852d4bb5c55669a470930f1";

const Weather = () => {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

console.log(url);

const res = await fetch(url);

      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();

      setWeather(data);
      setError("");
      updateTheme(data.weather[0].main);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  const updateTheme = (condition) => {
    document.body.className = "";

    if (condition === "Clear") {
      document.body.classList.add("sunny-bg");
    } else if (condition === "Rain") {
      document.body.classList.add("rainy-bg");
    } else if (condition === "Clouds") {
      document.body.classList.add("cloudy-bg");
    } else if (condition === "Snow") {
      document.body.classList.add("snowy-bg");
    } else if (condition === "Thunderstorm") {
      document.body.classList.add("thunder-bg");
    }
  };

  const iconMap = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Snow: "❄️",
    Thunderstorm: "⛈️",
    Mist: "🌫️",
  };

  return (
    <div className="weather-box">
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>SEARCH</button>
      </div>

      {error && <p className="error-text">{error}</p>}

      {weather && (
        <div className="weather-info">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <div className="temp-container">
            <p>{Math.round(weather.main.temp)}°C</p>
            <span>
              {iconMap[weather.weather[0].main] || "❓"}
            </span>
          </div>

          <p className="weather-description">
            {weather.weather[0].description}
          </p>
        </div>
      )}
    </div>
  );
};

export default Weather;