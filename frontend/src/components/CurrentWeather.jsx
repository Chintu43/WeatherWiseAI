import "./CurrentWeather.css";

function CurrentWeather({ weather, location }) {
  if (!weather) {
    return (
      <div className="current-weather-card">
        <h2>Search a city to view weather</h2>
      </div>
    );
  }

  return (
    <div className="current-weather-card">

      {/* Header */}
      <div className="weather-header">
        <div>
          <h2>📍 {location?.name || "Hyderabad"}</h2>
          <p>Current Weather</p>
        </div>

        <div className="weather-icon">
          🌤
        </div>
      </div>

      {/* Temperature */}
      <div className="temperature-section">
        <h1>{Math.round(weather.temperature_2m)}°C</h1>
      </div>

      {/* Weather Grid */}
      <div className="weather-grid">

        <div className="weather-box">
          <span>💧</span>
          <p>Humidity</p>
          <h3>{weather.relative_humidity_2m}%</h3>
        </div>

        <div className="weather-box">
          <span>💨</span>
          <p>Wind Speed</p>
          <h3>{weather.wind_speed_10m} km/h</h3>
        </div>

        <div className="weather-box">
          <span>☔</span>
          <p>Rain</p>
          <h3>{weather.precipitation || 0} mm</h3>
        </div>

        <div className="weather-box">
          <span>🌡️</span>
          <p>Feels Like</p>
          <h3>{Math.round(weather.apparent_temperature || weather.temperature_2m)}°C</h3>
        </div>

        <div className="weather-box">
          <span>🧭</span>
          <p>Wind Direction</p>
          <h3>{weather.wind_direction_10m}°</h3>
        </div>

        <div className="weather-box">
          <span>⚡</span>
          <p>Pressure</p>
          <h3>{weather.surface_pressure || "--"} hPa</h3>
        </div>

        <div className="weather-box">
          <span>☁️</span>
          <p>Cloud Cover</p>
          <h3>{weather.cloud_cover || "--"}%</h3>
        </div>

        <div className="weather-box">
          <span>👁️</span>
          <p>Visibility</p>
          <h3>{weather.visibility ? (weather.visibility / 1000).toFixed(1) : "--"} km</h3>
        </div>

      </div>

    </div>
  );
}

export default CurrentWeather;