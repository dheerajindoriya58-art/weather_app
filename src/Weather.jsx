
import React, { useState } from "react";
import { getWeather } from "./Api/Data";
import { LuWind } from "react-icons/lu";
import { WiHumidity } from "react-icons/wi";
import { FaSearch } from "react-icons/fa";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");

    try {
      const res = await getWeather(city);
      setWeather(res.data);
      console.log(res.data);
    } catch (err) {
      setError("City not found");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="weather-app">
        <h2>Weather App</h2>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button onClick={handleSearch}>
            <FaSearch />
          </button>
        </div>

        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {weather && (() => {
          // ✅ Safe destructuring
          // const {
          //   name,
          //   sys: { country },
          //   main: { temp, humidity },
          //   wind: { speed },
          //   weather: weatherInfo,

          // } = weather;

          const {
            name, 
            sys: {country},
            main: {humidity, temp},
            wind: {speed},
            weather : weatherInfo,
          } = weather;

          const icon = weatherInfo[0].icon;
          const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

          return (
            <div className="weather-info">
              <h2 className="city">
                {name}, {country}
              </h2>

              <div className="cloud">
                <p>{weatherInfo[0].main}</p>
                <img src={iconUrl} alt={weatherInfo[0].description} className="weather-icon" />
              </div>

              <div className="cloud">
                <p>{temp} °C</p>
              </div>

              <div className="grid-two-cols">
                <div className="flex">
                  <WiHumidity className="icon" />
                  <p>
                    {humidity}% <br /> Humidity
                  </p>
                </div>

                <div className="flex">
                  <LuWind className="icon" />
                  <p>
                    {speed} m/s <br /> Wind
                  </p>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}

export default Weather;
