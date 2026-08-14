import "./Highlights.css";

function getExpl(title, val, weather) {
  if (title === "Feels Like") {
    const appTemp = weather.apparent_temperature || weather.temperature_2m;
    if (appTemp > 35) return "Extremely hot; stay hydrated and seek shade.";
    if (appTemp > 28) return "Warm conditions expected today. Light clothing is recommended.";
    if (appTemp < 15) return "Cool weather; light layers recommended.";
    return "Comfortable temperature for outdoor activities.";
  }
  if (title === "Humidity") {
    const hum = weather.relative_humidity_2m;
    if (hum > 75) return "High humidity may make the temperature feel warmer.";
    if (hum < 30) return "Dry air observed; stay hydrated.";
    return "Optimal humidity levels for comfort.";
  }
  if (title === "Wind Speed") {
    const w = weather.wind_speed_10m;
    if (w > 35) return "Strong gusty winds; secure loose objects.";
    if (w > 15) return "Moderate winds are expected.";
    return "Light breeze; very calm conditions.";
  }
  if (title === "Wind Direction") {
    return `Blowing from ${weather.wind_direction_10m}° cardinal angle.`;
  }
  if (title === "Cloud Cover") {
    const c = weather.cloud_cover;
    if (c > 80) return "Overcast skies dominating the landscape.";
    if (c > 40) return "Partly cloudy with pleasant sunlight breaks.";
    return "Mostly clear skies with bright sunshine.";
  }
  if (title === "Rain") {
    const r = weather.precipitation || 0;
    if (r > 5) return "Heavy rain recorded; carry an umbrella.";
    if (r > 0) return "Light rainfall or drizzle active.";
    return "No rainfall recorded currently.";
  }
  if (title === "Pressure") {
    return "Standard sea-level atmospheric pressure.";
  }
  if (title === "Visibility") {
    const vis = weather.visibility ? weather.visibility / 1000 : 10;
    if (vis < 2) return "Low visibility; exercise caution while driving.";
    return "Clear line of sight for travel and navigation.";
  }
  return "Live telemetry reading.";
}

function Highlights({ weather }) {
  if (!weather) {
    return (
      <div className="highlight-card card-fallback">
        <h2>📊 Today's Highlights</h2>
        <p>Search a city to view detailed weather metrics.</p>
      </div>
    );
  }

  const data = [
    {
      icon: "🌡️",
      title: "Feels Like",
      value: `${Math.round(weather.apparent_temperature || weather.temperature_2m)}°C`
    },
    {
      icon: "💧",
      title: "Humidity",
      value: `${weather.relative_humidity_2m}%`
    },
    {
      icon: "🌬️",
      title: "Wind Speed",
      value: `${weather.wind_speed_10m} km/h`
    },
    {
      icon: "🧭",
      title: "Wind Direction",
      value: `${weather.wind_direction_10m}°`
    },
    {
      icon: "☁️",
      title: "Cloud Cover",
      value: `${weather.cloud_cover || 0}%`
    },
    {
      icon: "🌧️",
      title: "Rain",
      value: `${weather.precipitation || 0} mm`
    },
    {
      icon: "⚡",
      title: "Pressure",
      value: `${weather.surface_pressure || weather.pressure_msl || 1013} hPa`
    },
    {
      icon: "👁️",
      title: "Visibility",
      value: `${weather.visibility ? (weather.visibility / 1000).toFixed(1) : "10"} km`
    }
  ];

  return (
    <div className="highlights-container">
      <h2>📊 Today's Highlights</h2>

      <div className="highlight-grid">
        {data.map((item, index) => {
          const explanation = getExpl(item.title, item.value, weather);
          return (
            <div className="highlight-box" key={index}>
              <div className="highlight-header-row">
                <div className="highlight-icon">{item.icon}</div>
                <p className="highlight-title">{item.title}</p>
              </div>
              <h3 className="highlight-value">{item.value}</h3>
              <p className="highlight-expl">💡 {explanation}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Highlights;