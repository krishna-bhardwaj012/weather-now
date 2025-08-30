import React from "react";

function WeatherCard({ city, weather }) {
  const getWeatherIcon = (temp) => {
    if (temp > 25) return "☀️";
    if (temp > 15) return "⛅";
    if (temp > 5) return "☁️";
    return "❄️";
  };

  const getTemperatureColor = (temp) => {
    if (temp > 25) return "text-orange-500";
    if (temp > 15) return "text-yellow-500";
    if (temp > 5) return "text-blue-400";
    return "text-blue-600";
  };

  return (
    <div className="weather-card group">
      {/* Header with city and main weather icon */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
          {city}
        </h2>
        <div className="text-4xl animate-pulse">
          {getWeatherIcon(weather.temperature)}
        </div>
      </div>

      {/* Main temperature display */}
      <div className="text-center mb-6">
        <div className={`text-5xl font-bold mb-2 ${getTemperatureColor(weather.temperature)} transition-all duration-300`}>
          {weather.temperature}°C
        </div>
        <div className="text-gray-500 text-sm uppercase tracking-wide font-medium">
          Current Temperature
        </div>
      </div>

      {/* Weather details grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="weather-detail-item">
          <div className="text-2xl mb-1">💧</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Humidity</div>
          <div className="text-lg font-semibold text-gray-800">{weather.humidity}%</div>
        </div>
        
        <div className="weather-detail-item">
          <div className="text-2xl mb-1">💨</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Wind Speed</div>
          <div className="text-lg font-semibold text-gray-800">{weather.windspeed} km/h</div>
        </div>
      </div>

      {/* Sun times */}
      <div className="border-t border-gray-100 pt-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-xl">🌅</span>
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Sunrise</div>
              <div className="text-sm font-semibold text-gray-800">
                {new Date(weather.sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-xl">🌇</span>
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">Sunset</div>
              <div className="text-sm font-semibold text-gray-800">
                {new Date(weather.sunset).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
}

export default WeatherCard;