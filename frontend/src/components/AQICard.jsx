import "./AQICard.css";

function getAQIInfo(val) {
  if (val <= 50) {
    return {
      status: "Good",
      color: "#22c55e",
      badge: "aqi-good",
      icon: "🌱",
      recommendation: "Air quality is satisfactory. Ideal for outdoor exercise and activities.",
      sources: "Low vehicle emissions, clean wind circulation."
    };
  } else if (val <= 100) {
    return {
      status: "Moderate",
      color: "#eab308",
      badge: "aqi-moderate",
      icon: "🌾",
      recommendation: "Air quality is acceptable. Sensitive individuals should reduce prolonged heavy outdoor exertion.",
      sources: "Moderate traffic emissions, background dust, urban activity."
    };
  } else if (val <= 150) {
    return {
      status: "Unhealthy for Sensitive Groups",
      color: "#f97316",
      badge: "aqi-sensitive",
      icon: "⚠️",
      recommendation: "Members of sensitive groups may experience health effects. General public is less likely to be affected.",
      sources: "Vehicle exhaust, industrial emissions, airborne dust."
    };
  } else if (val <= 200) {
    return {
      status: "Unhealthy",
      color: "#ef4444",
      badge: "aqi-unhealthy",
      icon: "😷",
      recommendation: "Everyone may begin to experience health effects. Avoid prolonged outdoor exertion.",
      sources: "Heavy traffic congestion, industrial smoke, localized burning."
    };
  } else if (val <= 300) {
    return {
      status: "Very Unhealthy",
      color: "#a855f7",
      badge: "aqi-very-unhealthy",
      icon: "🚨",
      recommendation: "Health alert: everyone may experience more serious health effects. Stay indoors if possible.",
      sources: "Stagnant weather conditions, heavy pollution accumulation."
    };
  } else {
    return {
      status: "Hazardous",
      color: "#7f1d1d",
      badge: "aqi-hazardous",
      icon: "☠️",
      recommendation: "Health warning of emergency conditions. The entire population is likely to be affected.",
      sources: "Severe particulate matter concentration, industrial smog."
    };
  }
}

function AQICard({ aqi }) {
  if (!aqi || aqi.us_aqi === undefined) {
    return (
      <div className="aqi-card card-fallback">
        <h2>🌫️ Air Quality Intelligence</h2>
        <p>No air quality data available for this location.</p>
      </div>
    );
  }

  const aqiVal = Math.round(aqi.us_aqi);
  const info = getAQIInfo(aqiVal);

  const pollutants = [
    { label: "PM2.5", val: aqi.pm2_5 ? `${aqi.pm2_5.toFixed(1)} µg/m³` : "N/A", desc: "Fine Particles" },
    { label: "PM10", val: aqi.pm10 ? `${aqi.pm10.toFixed(1)} µg/m³` : "N/A", desc: "Coarse Particles" },
    { label: "CO", val: aqi.carbon_monoxide ? `${aqi.carbon_monoxide.toFixed(1)} µg/m³` : "N/A", desc: "Carbon Monoxide" },
    { label: "NO₂", val: aqi.nitrogen_dioxide ? `${aqi.nitrogen_dioxide.toFixed(1)} µg/m³` : "N/A", desc: "Nitrogen Dioxide" },
    { label: "SO₂", val: aqi.sulphur_dioxide ? `${aqi.sulphur_dioxide.toFixed(1)} µg/m³` : "N/A", desc: "Sulfur Dioxide" },
    { label: "O₃", val: aqi.ozone ? `${aqi.ozone.toFixed(1)} µg/m³` : "N/A", desc: "Ground-Level Ozone" }
  ];

  return (
    <div className="aqi-card">
      <div className="aqi-header">
        <h2>🌫️ Air Quality Intelligence</h2>
        <p>Real-time atmospheric pollutants & health index</p>
      </div>

      <div className="aqi-hero-section">
        <div className="aqi-hero-main">
          <span className="aqi-hero-icon">{info.icon}</span>
          <div>
            <div className="aqi-hero-val-row">
              <h1 style={{ color: info.color }}>{aqiVal}</h1>
              <span className={`aqi-status-badge ${info.badge}`}>
                {info.status}
              </span>
            </div>
            <p className="aqi-sub-title">US Air Quality Index (AQI)</p>
          </div>
        </div>
      </div>

      <div className="aqi-section-title">📊 Key Pollutant Breakdown</div>
      <div className="pollutants-grid">
        {pollutants.map((item, idx) => (
          <div key={idx} className="pollutant-box">
            <span className="pollutant-label">{item.label}</span>
            <h4 className="pollutant-value">{item.val}</h4>
            <span className="pollutant-desc">{item.desc}</span>
          </div>
        ))}
      </div>

      <div className="aqi-info-grid">
        <div className="aqi-info-box">
          <h4>🏭 Pollution Sources</h4>
          <p>{info.sources}</p>
        </div>

        <div className="aqi-info-box highlight-info">
          <h4>💡 Health Recommendation</h4>
          <p>{info.recommendation}</p>
        </div>
      </div>
    </div>
  );
}

export default AQICard;