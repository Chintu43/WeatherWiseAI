import { getWeatherDescription } from "../utils/weatherCode";
import "./AIWeatherSummary.css";

function AIWeatherSummary({ weather, forecast, location }) {
  if (!weather) return null;

  const cityName = location?.name || "the area";
  const temp = Math.round(weather.temperature_2m);
  const condition = getWeatherDescription(weather.weather_code);
  const maxProb = forecast?.precipitation_probability_max?.[0] || 0;
  const wind = weather.wind_speed_10m;

  let summaryText = `Today in ${cityName}, expect ${condition.toLowerCase()} skies with temperatures around ${temp}°C. `;

  if (maxProb > 60) {
    summaryText += `Rain is very likely today (${maxProb}% chance). Carry an umbrella if heading outdoors. `;
  } else if (maxProb > 30) {
    summaryText += `Passing showers are possible during the afternoon (${maxProb}% chance). `;
  } else {
    summaryText += `Mainly dry weather is anticipated throughout the day. `;
  }

  if (wind > 30) {
    summaryText += `Winds will remain strong at ${wind} km/h.`;
  } else if (wind > 15) {
    summaryText += `Winds will stay moderate around ${wind} km/h.`;
  } else {
    summaryText += `Winds will remain light and calm.`;
  }

  return (
    <div className="ai-summary-card">
      <div className="ai-summary-header">
        <span className="ai-robot-badge">🤖 AI Weather Summary</span>
        <span className="live-city-tag">📍 {cityName}</span>
      </div>
      <p className="ai-summary-text">{summaryText}</p>
    </div>
  );
}

export default AIWeatherSummary;
