import "./SunIntelligence.css";

function SunIntelligence({ forecast, weather }) {
  if (!forecast || !forecast.sunrise || !forecast.sunset) {
    return (
      <div className="sun-intel-card card-fallback">
        <h2>☀️ Sun Intelligence</h2>
        <p>Search a city to view sun intelligence metrics.</p>
      </div>
    );
  }

  const sunriseDate = new Date(forecast.sunrise[0]);
  const sunsetDate = new Date(forecast.sunset[0]);

  // Format sunrise & sunset
  const formatTime = (date) =>
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const sunriseStr = formatTime(sunriseDate);
  const sunsetStr = formatTime(sunsetDate);

  // Day Length calculation
  const diffMs = sunsetDate.getTime() - sunriseDate.getTime();
  const totalMinutes = Math.max(0, Math.floor(diffMs / (1000 * 60)));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const dayLengthStr = `${hours}h ${minutes}m`;

  // Golden Hour calculation: ~50 minutes before sunset
  const goldenStart = new Date(sunsetDate.getTime() - 50 * 60 * 1000);
  const goldenHourStr = `${formatTime(goldenStart)} – ${sunsetStr}`;

  // Photography rating based on weather/cloud cover
  const cloudCover = weather?.cloud_cover ?? 30;
  let photoRating = "Excellent 📸";
  let photoNote = "Ideal soft light with low glare.";
  if (cloudCover > 80) {
    photoRating = "Moderate ☁️";
    photoNote = "Heavy cloud cover may soften colors.";
  } else if (cloudCover > 40) {
    photoRating = "Very Good 🌤️";
    photoNote = "Dramatic skies with beautiful sunbeams.";
  }

  const uvMax = forecast.uv_index_max ? forecast.uv_index_max[0] : null;

  return (
    <div className="sun-intel-card">
      <div className="sun-intel-header">
        <h2>☀️ Sun Intelligence</h2>
        <p>Solar schedule & natural lighting conditions</p>
      </div>

      <div className="sun-intel-grid">
        <div className="sun-intel-box">
          <div className="box-icon">🌅</div>
          <div>
            <p className="box-label">Sunrise</p>
            <h3 className="box-value">{sunriseStr}</h3>
          </div>
        </div>

        <div className="sun-intel-box">
          <div className="box-icon">🌇</div>
          <div>
            <p className="box-label">Sunset</p>
            <h3 className="box-value">{sunsetStr}</h3>
          </div>
        </div>

        <div className="sun-intel-box">
          <div className="box-icon">⏳</div>
          <div>
            <p className="box-label">Day Length</p>
            <h3 className="box-value">{dayLengthStr}</h3>
          </div>
        </div>

        <div className="sun-intel-box highlight-box">
          <div className="box-icon">📸</div>
          <div>
            <p className="box-label">Golden Hour</p>
            <h3 className="box-value">{goldenHourStr}</h3>
          </div>
        </div>

        <div className="sun-intel-box">
          <div className="box-icon">📷</div>
          <div>
            <p className="box-label">Best Photography Time</p>
            <h3 className="box-value">{photoRating}</h3>
            <span className="box-sub">{photoNote}</span>
          </div>
        </div>

        {uvMax !== null && (
          <div className="sun-intel-box">
            <div className="box-icon">🕶️</div>
            <div>
              <p className="box-label">Max UV Index</p>
              <h3 className="box-value">{uvMax}</h3>
              <span className="box-sub">
                {uvMax >= 8 ? "Very High - Protection needed" : uvMax >= 5 ? "Moderate UV" : "Low UV Risk"}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="sun-intel-explanation">
        <span className="ai-badge">🤖 AI Insight</span>
        <p>
          Golden hour provides softer and warmer natural light, making it ideal for outdoor photography and cinematic landscapes.
        </p>
      </div>
    </div>
  );
}

export default SunIntelligence;
