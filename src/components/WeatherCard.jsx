import React from "react";
import {
  Cloud,
  CloudRain,
  Sun,
  CloudSnow,
  Wind,
  Droplets,
  Gauge,
  Eye,
  Sunrise,
  Sunset,
  MapPin,
} from "lucide-react";

function WeatherCard({ weatherData }) {
  const getWeatherIcon = (code, size = 64) => {
    const iconProps = { size, strokeWidth: 1.5 };
    if (code >= 200 && code < 600) return <CloudRain {...iconProps} />;
    if (code >= 600 && code < 700) return <CloudSnow {...iconProps} />;
    if (code >= 700 && code < 800) return <Wind {...iconProps} />;
    if (code === 800) return <Sun {...iconProps} />;
    return <Cloud {...iconProps} />;
  };

  const formatTime = (timestamp) =>
    new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="weather-content">
      <div className="main-weather">
        <div className="location">
          <MapPin size={24} />
          <h1>
            {weatherData.name}, {weatherData.sys.country}
          </h1>
        </div>

        <div className="current-weather">
          <div className="weather-icon-large">
            {getWeatherIcon(weatherData.weather[0].id, 120)}
          </div>

          <div className="temperature-section">
            <h2 className="temperature">
              {Math.round(weatherData.main.temp)}°C
            </h2>
            <p className="feels-like">
              Feels like {Math.round(weatherData.main.feels_like)}°C
            </p>
            <p className="description">
              {weatherData.weather[0].description}
            </p>
          </div>
        </div>
      </div>

      <div className="weather-details">
        <h3>Weather Details</h3>
        <div className="details-grid">
          <Detail icon={<Wind />} label="Wind Speed" value={`${weatherData.wind.speed} m/s`} />
          <Detail icon={<Droplets />} label="Humidity" value={`${weatherData.main.humidity}%`} />
          <Detail icon={<Gauge />} label="Pressure" value={`${weatherData.main.pressure} hPa`} />
          <Detail icon={<Eye />} label="Visibility" value={`${(weatherData.visibility / 1000).toFixed(1)} km`} />
          <Detail icon={<Sunrise />} label="Sunrise" value={formatTime(weatherData.sys.sunrise)} />
          <Detail icon={<Sunset />} label="Sunset" value={formatTime(weatherData.sys.sunset)} />
        </div>
      </div>
    </div>
  );
}

function Detail({ icon, label, value }) {
  return (
    <div className="detail-card">
      <div className="detail-icon">{icon}</div>
      <div className="detail-info">
        <span className="detail-label">{label}</span>
        <span className="detail-value">{value}</span>
      </div>
    </div>
  );
}

export default WeatherCard;
