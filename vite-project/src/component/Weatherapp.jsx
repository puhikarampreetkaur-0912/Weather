import { useState } from "react";
import axios from "axios";
import "./Weatherapp.css";

const API_KEY = "c84848fad1c61b187de63af6492eaefb";

function Weatherapp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
  if (!city) {
    setError("Enter city name");
    return;
  }

  try {
    setLoading(true);

    
    setWeather(null);   // clears old data
    setError("");       // clears old error

    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    setWeather(res.data);

  } catch {
    setWeather(null);   // remove old data on error
    setError("City not found");

  } finally {
    setLoading(false);
  }
};

  const today = new Date();

  const date = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });

  const day = today.toLocaleDateString("en-US", {
    weekday: "long",
  });

  const time = today.toLocaleTimeString();

  return (
    <div className="main">
      <div className="card">

        
        <div className="top">
          <h2>📍 {weather ? weather.name : "CITY NAME"}</h2>
          <div className="date-box">
            <p>{date}</p>
            <p>{time}</p>
          </div>
        </div>

        <h3 className="day">{day}</h3>

        
        <div className="search">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        
        {weather && (
          <div className="weather">

        
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather"
            />

            
            <div className="temp">
              {Math.round(weather.main.temp)}°
            </div>

            
            <div className="details">
              <p className="desc">{weather.weather[0].description}</p>
              <p>Feels Like: {Math.round(weather.main.feels_like)}°</p>

              <div className="extra">
                <p>💧 Humidity: {weather.main.humidity}%</p>
                <p>💨 Wind: {weather.wind.speed} km/h</p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Weatherapp; 