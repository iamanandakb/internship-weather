import { useState } from 'react'
import './App.css'

const WMO_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Icy fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Slight showers',
  81: 'Moderate showers',
  82: 'Violent showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with heavy hail',
}

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async () => {
    const trimmed = city.trim()
    if (!trimmed) return

    setLoading(true)
    setError('')
    setWeather(null)

    try {
      // Step 1: Get coordinates from Geocoding API
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=1`
      )
      const geoData = await geoRes.json()

      if (!geoData.results || geoData.results.length === 0) {
        setError(`City "${trimmed}" not found. Please check the spelling and try again.`)
        return
      }

      const { latitude, longitude, name, country } = geoData.results[0]

      // Step 2: Get weather data using coordinates
      const wxRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`
      )
      const wxData = await wxRes.json()

      if (!wxData.current) {
        throw new Error('Weather data unavailable')
      }

      const { temperature_2m, wind_speed_10m, weather_code, time } = wxData.current

      setWeather({
        cityLabel: country ? `${name}, ${country}` : name,
        temperature: Math.round(temperature_2m),
        windSpeed: Math.round(wind_speed_10m),
        condition: WMO_CODES[weather_code] ?? `Code ${weather_code}`,
        time: new Date(time).toLocaleString(undefined, {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      })
    } catch (err) {
      setError('Could not retrieve weather data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <div className="container">
      <h1 className="title">Weather Search</h1>

      <div className="search-bar">
        <input
          type="text"
          className="input"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn" onClick={handleSearch} disabled={loading}>
          Search
        </button>
      </div>

      {loading && (
        <p className="loading">Fetching weather data...</p>
      )}

      {error && (
        <div className="error">{error}</div>
      )}

      {weather && (
        <div className="card">
          <div className="card-header">
            <h2 className="city-name">{weather.cityLabel}</h2>
            <p className="obs-time">Observed: {weather.time}</p>
          </div>
          <div className="weather-grid">
            <div className="weather-item">
              <span className="label">Temperature</span>
              <span className="value">{weather.temperature}°C</span>
            </div>
            <div className="weather-item">
              <span className="label">Wind Speed</span>
              <span className="value">{weather.windSpeed} km/h</span>
            </div>
            <div className="weather-item">
              <span className="label">Condition</span>
              <span className="value condition">{weather.condition}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
