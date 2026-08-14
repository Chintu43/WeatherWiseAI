import React from "react";

const WeeklyForecast = ({ weather }) => {
  return (
    <div className="weekly-card">
      <h2>📅 7-Day Forecast</h2>

      {weather ? (
        <div>
          <p>Weekly forecast data will appear here.</p>
          <p>
            Current Temperature: {weather.main.temp}°C
          </p>
        </div>
      ) : (
        <p>No forecast data available</p>
      )}
    </div>
  );
};

export default WeeklyForecast;