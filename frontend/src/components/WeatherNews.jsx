import { getWeatherDescription } from "../utils/weatherCode";
import "./WeatherNews.css";

function WeatherNews({ weather, forecast, location, aqi }) {
  if (!weather) {
    return (
      <div className="news-card card-fallback">
        <h2>📰 AI Weather News</h2>
        <p>Search a city to generate live weather news analysis.</p>
      </div>
    );
  }

  const cityName = location?.name || "the local area";
  const temp = Math.round(weather.temperature_2m);
  const condition = getWeatherDescription(weather.weather_code);
  const wind = weather.wind_speed_10m;
  const rain = weather.rain || weather.precipitation || 0;
  const maxProb = forecast?.precipitation_probability_max?.[0] || 0;

  const tomorrowTempMax = forecast?.temperature_2m_max?.[1]
    ? Math.round(forecast.temperature_2m_max[1])
    : temp;
  const tomorrowCondition = forecast?.weather_code?.[1]
    ? getWeatherDescription(forecast.weather_code[1])
    : condition;

  const aqiVal = aqi?.us_aqi ? Math.round(aqi.us_aqi) : null;

  // Generate natural language paragraphs based strictly on API data
  const headline = `Weather Bulletin: ${cityName} experiences ${condition.toLowerCase()} with temperatures around ${temp}°C.`;

  const todaySummary = `Current weather observations for ${cityName} indicate ${condition.toLowerCase()} conditions. The current temperature is standing at ${temp}°C (feels like ${Math.round(
    weather.apparent_temperature || temp
  )}°C) with relative humidity at ${weather.relative_humidity_2m}%.`;

  let tempOutlook = `Temperatures today reach a maximum around ${temp}°C. `;
  if (temp > 35) {
    tempOutlook += "Unseasonably warm conditions prevail across the region. High heat index precautions are advised.";
  } else if (temp < 15) {
    tempOutlook += "Cooler temperatures remain in effect. Crisp atmospheric conditions observed throughout the day.";
  } else {
    tempOutlook += "Mild and pleasant temperature levels are expected to continue throughout the daytime hours.";
  }

  let rainOutlook = "";
  if (rain > 5 || maxProb >= 70) {
    rainOutlook = `Monsoon / precipitation activity is elevated over ${cityName}, with high probability of rainfall (${maxProb}%) and ${rain} mm precipitation recorded.`;
  } else if (maxProb >= 30) {
    rainOutlook = `Isolated light showers or overcast patches remain possible during afternoon hours with a ${maxProb}% chance of rain.`;
  } else {
    rainOutlook = `Low rainfall likelihood expected today (${maxProb}% precipitation chance). Mostly dry atmospheric conditions persist.`;
  }

  let windOutlook = `Winds are blowing at ${wind} km/h from ${weather.wind_direction_10m || 0}°. `;
  if (wind > 30) {
    windOutlook += "Breezy to gusty wind conditions are active in open areas.";
  } else {
    windOutlook += "Gentle to moderate atmospheric airflow is observed.";
  }

  let aqiOutlook = aqiVal
    ? `Air Quality Index for ${cityName} is measured at ${aqiVal}. ${
        aqiVal <= 50
          ? "Air quality remains clean and favorable."
          : aqiVal <= 100
          ? "Moderate air quality observed; acceptable for general outdoors."
          : "Elevated pollutant levels recorded. Outdoor precautions recommended."
      }`
    : "Air quality telemetry data currently updating.";

  const tomorrowOutlook = `Looking ahead to tomorrow for ${cityName}: Expected maximum temperature around ${tomorrowTempMax}°C under ${tomorrowCondition.toLowerCase()} skies.`;

  const newsItems = [
    { title: "Today's Summary", content: todaySummary, icon: "📌" },
    { title: "Temperature Outlook", content: tempOutlook, icon: "🌡️" },
    { title: "Rainfall Outlook", content: rainOutlook, icon: "🌧️" },
    { title: "Wind Conditions", content: windOutlook, icon: "💨" },
    { title: "Air Quality Analysis", content: aqiOutlook, icon: "🌫️" },
    { title: "Tomorrow's Outlook", content: tomorrowOutlook, icon: "📅" }
  ];

  return (
    <div className="news-card">
      <div className="news-header">
        <div>
          <h2>📰 Today's Weather News</h2>
          <span className="news-disclaimer-badge">
            🤖 AI Weather Summary based on current forecast data
          </span>
        </div>
      </div>

      <div className="news-headline-banner">
        <span className="breaking-tag">LIVE REPORT</span>
        <h3>{headline}</h3>
      </div>

      <div className="news-grid">
        {newsItems.map((item, idx) => (
          <div key={idx} className="news-box">
            <div className="news-box-title">
              <span className="news-icon">{item.icon}</span>
              <h4>{item.title}</h4>
            </div>
            <p>{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherNews;
