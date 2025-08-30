import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  const getWeather = async (selectedCity) => {
    try {
      setError("");
      setWeather(null);

      // 1. Geocoding: get lat/lon
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${selectedCity}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("❌ City not found!");
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];
      setCity(`${name}, ${country}`);

      // 2. Weather fetch with more details
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,weathercode&daily=sunrise,sunset&timezone=auto`
      );
      const data = await weatherRes.json();

      setWeather({
        temperature: data.current_weather.temperature,
        windspeed: data.current_weather.windspeed,
        code: data.current_weather.weathercode,
        humidity: data.hourly.relative_humidity_2m[0], // first hourly humidity
        sunrise: data.daily.sunrise[0],
        sunset: data.daily.sunset[0],
      });
    } catch (err) {
      setError("⚠️ Error fetching weather!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-blue-400 p-6">
      <h1 className="text-4xl font-bold mb-6 text-white drop-shadow-lg flex items-center gap-2">
        🌍 Weather Now
      </h1>

      <SearchBar onSearch={getWeather} />

      {error && <p className="text-red-700 mt-4">{error}</p>}

      {weather && (
        <WeatherCard city={city} weather={weather} />
      )}
    </div>
  );
}

export default App;
