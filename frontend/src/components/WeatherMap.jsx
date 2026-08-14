import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getWeatherDescription } from "../utils/weatherCode";
import "./WeatherMap.css";

const customIcon = L.divIcon({
  className: "custom-map-pin",
  html: `<div class="map-pin-inner">📍</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -18]
});

function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] !== undefined && center[1] !== undefined) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
}

function WeatherMap({ weather, location, city }) {
  if (!weather || !location) {
    return (
      <div className="weather-map-container card-fallback">
        <h2>🌍 Interactive Weather Map</h2>
        <div className="map-loading">
          <p>⏳ Loading map data for location...</p>
        </div>
      </div>
    );
  }

  const lat = location.latitude ?? location.lat ?? 17.385;
  const lon = location.longitude ?? location.lon ?? 78.4867;
  const center = [lat, lon];
  const cityName = location.name || city || "Selected Location";
  const condition = getWeatherDescription(weather.weather_code);

  return (
    <div className="weather-map-card">
      <div className="map-header">
        <h2>🌍 Interactive Weather Map</h2>
        <p>Live coordinates: {lat.toFixed(4)}°, {lon.toFixed(4)}°</p>
      </div>

      <div className="map-wrapper">
        <MapContainer
          center={center}
          zoom={10}
          scrollWheelZoom={true}
          className="leaflet-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <RecenterMap center={center} />
          <Marker position={center} icon={customIcon}>
            <Popup className="weather-map-popup">
              <div className="popup-content">
                <h3>📍 {cityName}</h3>
                <div className="popup-details">
                  <p><strong>Condition:</strong> {condition}</p>
                  <p><strong>Temperature:</strong> {Math.round(weather.temperature_2m)}°C</p>
                  <p><strong>Humidity:</strong> {weather.relative_humidity_2m}%</p>
                  <p><strong>Wind:</strong> {weather.wind_speed_10m} km/h</p>
                </div>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}

export default WeatherMap;
