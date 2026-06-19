# Weather Search App

A React application that lets users search for any city and view its current weather using the Open-Meteo API.

## Features

- Search by city name
- Fetches coordinates via the Geocoding API (API chaining)
- Displays temperature, wind speed, weather condition, and time of observation
- Loading and error states handled with conditional rendering

## APIs Used

- [Open-Meteo Geocoding API](https://geocoding-api.open-meteo.com/v1/search)
- [Open-Meteo Forecast API](https://api.open-meteo.com/v1/forecast)

## Getting Started

```bash
npm install
npm run dev
```

## Concepts Covered

- React Functional Components
- `useState` for state management
- `async/await` with the Fetch API
- API chaining
- Conditional rendering
- Error handling
