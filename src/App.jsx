
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "b2ab7f4d8562fd41085c366c4cbad3c1";

  // Fetch weather details using async/await
  const getWeather = async () => {
    try {
      if (!city) {
        setError("Please enter a city name");
        setWeather(null);
        return;
      }

      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  return (
    <div className="container mt-5 text-center">
      <h2 className="mb-4">🌤️ Weather App</h2>

      <div className="input-group mb-3 w-50 mx-auto">
        <input
          type="text"
          className="form-control"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="btn btn-primary" onClick={getWeather}>
          Get Weather
        </button>
      </div>

      {error && <p className="text-danger">{error}</p>}

      {weather && (
        <div className="card mx-auto mt-4 shadow" style={{ maxWidth: "400px" }}>
          <div className="card-body">
            <h3 className="card-title">{weather.name}</h3>
            <h5 className="card-subtitle mb-2 text-muted">
              {weather.weather[0].description.toUpperCase()}
            </h5>
            <p className="card-text">
              🌡️ Temperature: {weather.main.temp}°C
              <br />
              💧 Humidity: {weather.main.humidity}%
              <br />
              🌬️ Wind Speed: {weather.wind.speed} m/s
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
