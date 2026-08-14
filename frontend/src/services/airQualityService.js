export async function getAirQuality(latitude, longitude) {
  const url =
    `https://air-quality-api.open-meteo.com/v1/air-quality?` +
    `latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to fetch air quality");
  }

  return await response.json();
}