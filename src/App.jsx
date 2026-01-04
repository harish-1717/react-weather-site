import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

const DEFAULT_CITY = "sivakasi";
const API_KEY = import.meta.env.VITE_API_KEY;

function App() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [results, setResults] = useState([]);

  console.log(API_KEY);

  const fetchWeather = async (latitude, longitude) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
      );
      const data = await res.json();
      setWeatherData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCitySelect = async (selectedCity) => {
    setCity(selectedCity.name);
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${selectedCity.name}&count=10&language=en&format=json`
      );
      const geoData = await geoRes.json();
      if (geoData.results?.length > 0) {
        const { latitude, longitude } = geoData.results[0];
        fetchWeather(latitude, longitude);
      }
    } catch (err) {
      console.error(err);
    }
    setSearchInput("");
    setResults([]);
  };

  const handleSearchChange = async (e) => {
    const input = e.target.value;
    setSearchInput(input);

    if (input.length < 3) {
      setResults([]);
      return;
    }

    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${input}&count=10&language=en&format=json`
      );
      const data = await res.json();
      setResults(data.results || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    handleCitySelect({ name: DEFAULT_CITY });
  }, []);

  const getBackgroundClass = (code) => {
    if (code >= 200 && code < 600) return "rainy";
    if (code >= 600 && code < 700) return "snowy";
    if (code >= 700 && code < 800) return "misty";
    if (code === 800) return "sunny";
    return "cloudy";
  };

  return (
    <div
      className={`app-container ${
        weatherData ? getBackgroundClass(weatherData.weather[0].id) : ""
      }`}
    >
      <div className="weather-app">
        <SearchBar
          searchInput={searchInput}
          results={results}
          onSearchChange={handleSearchChange}
          onCitySelect={handleCitySelect}
        />

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {weatherData && !loading && (
          <WeatherCard weatherData={weatherData} />
        )}
      </div>
    </div>
  );
}

export default App;
