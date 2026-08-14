import { useState } from "react";
import { getCoordinates } from "../services/geocodingService";
import { getWeather } from "../services/weatherService";
import { getWeatherDescription } from "../utils/weatherCode";
import "./TravelPlanner.css";

function TravelPlanner() {
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState(null);

  const handleGenerateReport = async (e) => {
    e?.preventDefault();
    if (!destination.trim()) {
      setError("Please enter a valid destination city.");
      return;
    }

    setLoading(true);
    setError("");
    setReport(null);

    try {
      // 1. Geocode destination
      const loc = await getCoordinates(destination);

      // 2. Fetch forecast
      const weatherData = await getWeather(loc.latitude, loc.longitude);
      const daily = weatherData.daily;
      const current = weatherData.current;

      // 3. Analyze data
      const dates = daily.time || [];
      const maxTemps = daily.temperature_2m_max || [];
      const minTemps = daily.temperature_2m_min || [];
      const rainProbs = daily.precipitation_probability_max || [];
      const weatherCodes = daily.weather_code || [];

      let totalMaxTemp = 0;
      let totalMinTemp = 0;
      let maxRainProb = 0;
      const bestDays = [];
      const avoidDays = [];

      dates.forEach((dateStr, idx) => {
        const dateObj = new Date(dateStr);
        const dayLabel = dateObj.toLocaleDateString([], { month: "short", day: "numeric" });
        const maxT = maxTemps[idx] ?? 30;
        const minT = minTemps[idx] ?? 20;
        const rainP = rainProbs[idx] ?? 0;
        const wCode = weatherCodes[idx] ?? 0;

        totalMaxTemp += maxT;
        totalMinTemp += minT;
        if (rainP > maxRainProb) maxRainProb = rainP;

        if (rainP > 60 || wCode === 95 || wCode === 96 || wCode === 99) {
          avoidDays.push(`${dayLabel} (${getWeatherDescription(wCode)} - ${rainP}% rain)`);
        } else {
          bestDays.push(dayLabel);
        }
      });

      const avgMaxTemp = dates.length ? Math.round(totalMaxTemp / dates.length) : Math.round(current.temperature_2m);
      const avgMinTemp = dates.length ? Math.round(totalMinTemp / dates.length) : Math.round(current.temperature_2m - 5);

      // Travel Score calculation (0 - 100)
      let travelScore = 85;
      if (maxRainProb > 70) travelScore -= 30;
      else if (maxRainProb > 40) travelScore -= 15;

      if (avgMaxTemp > 38 || avgMaxTemp < 5) travelScore -= 20;
      else if (avgMaxTemp > 34) travelScore -= 10;

      if (current.wind_speed_10m > 30) travelScore -= 10;

      travelScore = Math.max(15, Math.min(100, travelScore));

      // Packing recommendations
      const packing = ["Comfortable footwear", "Universal travel adapter"];
      if (avgMaxTemp > 25) {
        packing.push("Sunglasses & sunscreen");
        packing.push("Light breathable cotton clothes");
      }
      if (maxRainProb > 30) {
        packing.push("Rain jacket or umbrella");
      }
      if (avgMinTemp < 15) {
        packing.push("Warm jacket / sweater");
      }

      // Suitability
      const outdoorSuitability = maxRainProb < 40 && avgMaxTemp < 35 ? "High 🏖️" : "Moderate 🌦️";
      const photoSuitability = current.cloud_cover < 70 ? "Excellent 📸" : "Good ☁️";

      setReport({
        locationName: loc.name + (loc.country ? `, ${loc.country}` : ""),
        mainCondition: getWeatherDescription(current.weather_code),
        tempRange: `${avgMinTemp}°C – ${avgMaxTemp}°C`,
        currentWind: `${current.wind_speed_10m} km/h`,
        rainProb: `${maxRainProb}%`,
        bestDays: bestDays.slice(0, 3),
        avoidDays: avoidDays.length ? avoidDays.slice(0, 2) : ["None - Great weather expected!"],
        packing,
        travelScore,
        outdoorSuitability,
        photoSuitability
      });
    } catch (err) {
      console.error(err);
      setError("Unable to generate travel report for this location. Please check the city name and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="travel-planner-card">
      <div className="travel-header">
        <h2>✈️ AI Travel Planner</h2>
        <p>Smart forecast analysis & destination travel insights</p>
      </div>

      <form onSubmit={handleGenerateReport} className="travel-form">
        <div className="form-group">
          <label>Destination City</label>
          <input
            type="text"
            placeholder="e.g. Goa, Paris, Tokyo, Mumbai"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="travel-input"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="travel-input"
            />
          </div>

          <div className="form-group">
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="travel-input"
            />
          </div>
        </div>

        <button type="submit" className="generate-btn" disabled={loading}>
          {loading ? "✈️ Analyzing Forecast..." : "🌴 Generate Travel Report"}
        </button>
      </form>

      {error && <div className="travel-error">{error}</div>}

      {report && (
        <div className="travel-report-container">
          <div className="report-header">
            <div>
              <h3>🌴 {report.locationName} Travel Report</h3>
              <p>Overall Condition: {report.mainCondition}</p>
            </div>
            <div className="travel-score-badge">
              <span className="score-label">Travel Score</span>
              <span className="score-val">{report.travelScore}/100</span>
            </div>
          </div>

          <div className="report-grid">
            <div className="report-box">
              <div className="report-icon">🌡️</div>
              <div>
                <p>Temperature Range</p>
                <h4>{report.tempRange}</h4>
              </div>
            </div>

            <div className="report-box">
              <div className="report-icon">🌧️</div>
              <div>
                <p>Max Rain Probability</p>
                <h4>{report.rainProb}</h4>
              </div>
            </div>

            <div className="report-box">
              <div className="report-icon">💨</div>
              <div>
                <p>Wind Speed</p>
                <h4>{report.currentWind}</h4>
              </div>
            </div>

            <div className="report-box">
              <div className="report-icon">📸</div>
              <div>
                <p>Photography Suitability</p>
                <h4>{report.photoSuitability}</h4>
              </div>
            </div>

            <div className="report-box">
              <div className="report-icon">🏖️</div>
              <div>
                <p>Outdoor/Beach Suitability</p>
                <h4>{report.outdoorSuitability}</h4>
              </div>
            </div>
          </div>

          <div className="report-sections-row">
            <div className="report-list-box">
              <h4>📅 Recommended Best Days</h4>
              <ul>
                {report.bestDays.map((day, idx) => (
                  <li key={idx}>✨ {day}</li>
                ))}
              </ul>
            </div>

            <div className="report-list-box warning-box">
              <h4>⚠️ Days / Conditions to Caution</h4>
              <ul>
                {report.avoidDays.map((day, idx) => (
                  <li key={idx}>☔ {day}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="report-packing-box">
            <h4>🎒 Packing Checklist</h4>
            <div className="packing-tags">
              {report.packing.map((item, idx) => (
                <span key={idx} className="packing-tag">
                  ✔ {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TravelPlanner;
