import { useState, useEffect } from "react";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import Sidebar from "../components/Sidebar";
import CurrentWeather from "../components/CurrentWeather";
import Highlights from "../components/Highlights";
import HourlyForecast from "../components/HourlyForecast";
import Forecast from "../components/Forecast";
import SunCard from "../components/SunCard";
import AQICard from "../components/AQICard";
import WeatherChart from "../components/WeatherChart";
import ChatBot from "../components/ChatBot";
import AlertBox from "../components/AlertBox";
import Footer from "../components/Footer";

// New Component Imports
import WeatherMap from "../components/WeatherMap";
import SunIntelligence from "../components/SunIntelligence";
import TravelPlanner from "../components/TravelPlanner";
import WeatherNews from "../components/WeatherNews";
import ActivityPlanner from "../components/ActivityPlanner";
import AIWeatherSummary from "../components/AIWeatherSummary";

import { getCoordinates } from "../services/geocodingService";
import { getWeather } from "../services/weatherService";
import { getAirQuality } from "../services/airQualityService";

function Home() {
  const [city, setCity] = useState("Hyderabad");

  const [weather, setWeather] = useState(null);
  const [location, setLocation] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [hourly, setHourly] = useState(null);
  const [aqi, setAqi] = useState(null);

  // Default page
  const [active, setActive] = useState("chart");

  // Sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleSearch(searchCity) {
    const targetCity = searchCity || city;
    try {
      const loc = await getCoordinates(targetCity);
      setLocation(loc);

      const data = await getWeather(loc.latitude, loc.longitude);

      setWeather(data.current);
      setHourly(data.hourly);
      setForecast(data.daily);

      const air = await getAirQuality(loc.latitude, loc.longitude);

      setAqi(air.current);
    } catch (error) {
      console.log(error);
    }
  }

  // Fetch initial weather for default city on mount
  useEffect(() => {
    handleSearch("Hyderabad");
  }, []);

  async function handleCurrentLocation() {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      try {
        const data = await getWeather(lat, lon);

        setWeather(data.current);
        setHourly(data.hourly);
        setForecast(data.daily);

        const air = await getAirQuality(lat, lon);

        setAqi(air.current);

        setLocation({
          name: "Current Location",
          latitude: lat,
          longitude: lon
        });
      } catch (err) {
        console.log(err);
      }
    });
  }

  return (
    <>
      <Header />

      <button
        className="menu-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
        {!sidebarOpen && <span>More Information</span>}
      </button>

      <div className="dashboard-wrapper">
        {/* Sidebar */}
        <div className={sidebarOpen ? "side-panel open" : "side-panel"}>
          <Sidebar
            active={active}
            setActive={setActive}
            close={() => setSidebarOpen(false)}
          />
        </div>

        {/* Weather Content */}
        <div className="weather-section">
          <SearchBar
            city={city}
            setCity={setCity}
            onSearch={() => handleSearch(city)}
            onLocation={handleCurrentLocation}
          />

          <CurrentWeather weather={weather} location={location} />

          <AIWeatherSummary
            weather={weather}
            forecast={forecast}
            location={location}
          />

          {active === "chart" && <WeatherChart hourly={hourly} />}

          {active === "highlights" && <Highlights weather={weather} />}

          {active === "hourly" && <HourlyForecast hourly={hourly} />}

          {active === "forecast" && <Forecast forecast={forecast} />}

          {active === "sun" && <SunCard forecast={forecast} />}

          {active === "aqi" && <AQICard aqi={aqi} />}

          {active === "chat" && (
            <ChatBot
              weather={weather}
              forecast={forecast}
              location={location}
              aqi={aqi}
            />
          )}

          {active === "alert" && (
            <AlertBox weather={weather} forecast={forecast} aqi={aqi} />
          )}

          {/* New Sidebar Feature Views */}
          {active === "map" && (
            <WeatherMap weather={weather} location={location} city={city} />
          )}

          {active === "sun-intelligence" && (
            <SunIntelligence forecast={forecast} weather={weather} />
          )}

          {active === "travel" && <TravelPlanner />}

          {active === "news" && (
            <WeatherNews
              weather={weather}
              forecast={forecast}
              location={location}
              aqi={aqi}
            />
          )}

          {active === "activity" && (
            <ActivityPlanner
              weather={weather}
              forecast={forecast}
              aqi={aqi}
            />
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;