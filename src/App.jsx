import React, { useState } from 'react'
import './App.css'
const API_KEY = '5b86f69d26eac97da98c41c9555fe7c2'

export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const getWeather = async () => {
    if(!city) {
      setError('Please enter a city name');
      return;
    }
    try {
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeather(data);
    } catch (error) {
      setError(error.message);
      setWeather(null);
    }
  };
  return (
    <div className='app'>
      <div className='header'></div>
      <h1>Weather App</h1>
      <div className='section'>
        <div className='search'>
          <input
            type='text'
            placeholder='Enter city name'
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
          <button type='button' onClick={getWeather}>Search</button>
        </div>

        {weather && (
          <div className='weather-card'>
            <h2>{weather.name}</h2>
            <p>Temperature: {weather.main.temp}°C</p>
            <p>Description: {weather.weather[0].description}</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind Speed: {weather.wind.speed} m/s</p>
          </div>
        )}

        {error && <p className='error'>{error}</p>}
      </div>

      <div className='footer'>
        <p>© 2024 Weather App</p>
      </div>
    </div>
  )
}


