const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export async function getWeather(latitude, longitude) {
  const url =
    `${BASE_URL}?latitude=${latitude}` +
    `&longitude=${longitude}` +

    // Current Weather
    `&current=` +
    [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "surface_pressure",
      "wind_speed_10m",
      "wind_direction_10m",
      "cloud_cover",
      "rain",
      "visibility",
      "weather_code",
      "is_day"
    ].join(",") +

    // Hourly Forecast
    `&hourly=` +
    [
      "temperature_2m",
      "relative_humidity_2m",
      "wind_speed_10m",
      "rain",
      "weather_code"
    ].join(",") +

    // 7-Day Forecast
    `&daily=` +
    [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "sunrise",
      "sunset",
      "uv_index_max",
      "precipitation_probability_max"
    ].join(",") +

    `&forecast_days=7` +
    `&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch weather data.");
  }

  return await response.json();
}