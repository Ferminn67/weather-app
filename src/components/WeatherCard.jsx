import React from "react";
import { WiThermometer, WiHumidity } from "react-icons/wi";

const WeatherCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="weather-card">
      <h2>{data.name}, {data.country}</h2>

      <img src={data.icon} alt="icono clima" />

      <h1>{Math.round(data.temp)}°C</h1>
      <p>{data.description}</p>

      <div className="weather-details">
        <div>
          <WiThermometer size={30} /> {data.temp_min}°C / {data.temp_max}°C
        </div>
        <div>
          <WiHumidity size={30} /> {data.humidity}%
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
