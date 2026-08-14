import { useState, useRef } from "react";
import "./AlertBox.css";

function AlertBox({ weather, forecast, aqi }) {
  const [notificationPermission, setNotificationPermission] = useState(
    typeof window !== "undefined" && "Notification" in window
      ? Notification.permission
      : "unsupported"
  );
  const [notificationStatus, setNotificationStatus] = useState("");
  const sentNotifications = useRef(new Set());

  if (!weather) {
    return (
      <div className="alert-card card-fallback">
        <h2>⚠️ Smart Weather Alerts</h2>
        <p>Search a city to view current weather alerts.</p>
      </div>
    );
  }

  // Derive dynamic alerts based on actual data
  const alerts = [];

  const temp = weather.temperature_2m;
  const wind = weather.wind_speed_10m;
  const rain = weather.rain || weather.precipitation || 0;
  const code = weather.weather_code;
  const maxProb = forecast?.precipitation_probability_max?.[0] || 0;
  const aqiVal = aqi?.us_aqi || 0;

  // 1. Extreme Heat / Cold
  if (temp >= 40) {
    alerts.push({
      id: "extreme-heat",
      type: "DANGER",
      icon: "🔥",
      title: "Extreme Heat Warning",
      message: `Temperatures are reaching ${Math.round(temp)}°C. Stay indoors and remain hydrated.`,
      recommendation: "Avoid outdoor direct sunlight during peak daytime hours."
    });
  } else if (temp >= 35) {
    alerts.push({
      id: "heat-alert",
      type: "WARNING",
      icon: "🌡️",
      title: "Heat Alert",
      message: `High temperature recorded at ${Math.round(temp)}°C.`,
      recommendation: "Drink plenty of water and wear light cotton clothing."
    });
  } else if (temp <= 5) {
    alerts.push({
      id: "cold-alert",
      type: "WARNING",
      icon: "🥶",
      title: "Cold Weather Alert",
      message: `Low temperature of ${Math.round(temp)}°C recorded.`,
      recommendation: "Dress in warm layers."
    });
  }

  // 2. Heavy Rain / Precipitation
  if (code === 95 || code === 96 || code === 99) {
    alerts.push({
      id: "thunderstorm",
      type: "DANGER",
      icon: "⛈️",
      title: "Thunderstorm Warning",
      message: "Severe thunderstorm activity detected in the area.",
      recommendation: "Seek sturdy shelter immediately and stay away from open fields."
    });
  } else if (rain >= 5 || maxProb >= 70) {
    alerts.push({
      id: "heavy-rain",
      type: "WARNING",
      icon: "☔",
      title: "Heavy Rain Expected",
      message: `Precipitation probability is ${maxProb}% with rain recorded at ${rain} mm.`,
      recommendation: "Carry an umbrella and watch for waterlogging."
    });
  }

  // 3. High Winds
  if (wind >= 45) {
    alerts.push({
      id: "severe-wind",
      type: "DANGER",
      icon: "🌪️",
      title: "Severe High Wind Warning",
      message: `Wind gusts up to ${wind} km/h detected.`,
      recommendation: "Secure loose outdoor objects and drive carefully."
    });
  } else if (wind >= 30) {
    alerts.push({
      id: "high-wind",
      type: "WARNING",
      icon: "💨",
      title: "Strong Wind Advisory",
      message: `Wind speed measured at ${wind} km/h.`,
      recommendation: "Exercise caution when driving high-profile vehicles."
    });
  }

  // 4. Air Quality Alert
  if (aqiVal > 150) {
    alerts.push({
      id: "poor-aqi-danger",
      type: "DANGER",
      icon: "🌫️",
      title: "Unhealthy Air Quality Alert",
      message: `AQI index is currently ${Math.round(aqiVal)} (Unhealthy).`,
      recommendation: "Wear an N95 mask outdoors and use air purifiers indoors."
    });
  } else if (aqiVal > 100) {
    alerts.push({
      id: "poor-aqi-warning",
      type: "WARNING",
      icon: "🌫️",
      title: "Poor Air Quality Advisory",
      message: `AQI index is ${Math.round(aqiVal)} (Unhealthy for Sensitive Groups).`,
      recommendation: "Sensitive individuals should limit prolonged outdoor exertion."
    });
  }

  // Handle Notifications
  const handleEnableNotifications = async () => {
    if (!("Notification" in window)) {
      setNotificationStatus("Browser does not support notifications.");
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);

      if (permission === "granted") {
        setNotificationStatus("Notifications enabled! You will be alerted for severe weather.");
        sendWeatherNotifications(alerts);
      } else if (permission === "denied") {
        setNotificationStatus("Notification permission was denied in browser settings.");
      }
    } catch (err) {
      setNotificationStatus("Failed to enable notifications.");
    }
  };

  const sendWeatherNotifications = (currentAlerts) => {
    if (Notification.permission !== "granted") return;

    currentAlerts.forEach((alert) => {
      if (!sentNotifications.current.has(alert.id)) {
        sentNotifications.current.add(alert.id);
        new Notification(`WeatherWise Alert: ${alert.title}`, {
          body: `${alert.message} ${alert.recommendation}`,
          icon: "/favicon.ico"
        });
      }
    });
  };

  return (
    <div className="alert-card">
      <div className="alert-header">
        <div>
          <h2>⚠️ Smart Weather Alerts</h2>
          <p>Real-time safety advisories & atmospheric warnings</p>
        </div>

        <div className="notification-action">
          {notificationPermission === "granted" ? (
            <span className="notif-badge enabled">🔔 Notifications Active</span>
          ) : notificationPermission === "unsupported" ? (
            <span className="notif-badge unsupported">🔕 Notifications Unavailable</span>
          ) : (
            <button className="notif-btn" onClick={handleEnableNotifications}>
              🔔 Enable Weather Notifications
            </button>
          )}
        </div>
      </div>

      {notificationStatus && (
        <div className="notif-status-msg">{notificationStatus}</div>
      )}

      {alerts.length === 0 ? (
        <div className="no-alert-box">
          <div className="no-alert-icon">✅</div>
          <div>
            <h3>No Major Weather Alerts</h3>
            <p>Atmospheric conditions are stable with no severe weather warnings active.</p>
          </div>
        </div>
      ) : (
        <div className="alerts-list">
          {alerts.map((alert) => (
            <div key={alert.id} className={`alert-item ${alert.type.toLowerCase()}`}>
              <div className="alert-icon-col">{alert.icon}</div>
              <div className="alert-body">
                <div className="alert-title-row">
                  <h4>{alert.title}</h4>
                  <span className={`severity-badge ${alert.type.toLowerCase()}`}>
                    {alert.type}
                  </span>
                </div>
                <p className="alert-message">{alert.message}</p>
                <p className="alert-recommendation">💡 {alert.recommendation}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AlertBox;