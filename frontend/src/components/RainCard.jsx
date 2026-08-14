function RainCard({ hourly }) {
  if (!hourly) return null;

  const rain = hourly.precipitation_probability[0];

  let status = "🟢 Low Chance";
  let message = "No rain expected.";

  if (rain >= 30 && rain < 60) {
    status = "🟡 Moderate Chance";
    message = "Carry an umbrella if going outside.";
  }

  if (rain >= 60) {
    status = "🔴 High Chance";
    message = "Rain is likely. Take an umbrella.";
  }

  return (
    <div className="section">
      <h2>🌧 Rain Prediction</h2>

      <div className="rain-card">
        <h1>{rain}%</h1>

        <h3>{status}</h3>

        <p>{message}</p>
      </div>
    </div>
  );
}

export default RainCard;