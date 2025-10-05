// src/config/weather.js
// Weather API Configuration

export const WEATHER_CONFIG = {
  // Get your free API key from: https://openweathermap.org/api
  API_KEY: 'af860a8210791ae85d42264d70b1d7c2', // Your OpenWeatherMap API key
  
  // API endpoints
  BASE_URL: 'https://api.openweathermap.org/data/2.5',
  
  // Default fallback data when API is unavailable
  FALLBACK_DATA: {
    temp: 22,
    description: 'Weather unavailable',
    city: 'Location not found',
    details: {
      sensible: 27,
      precipitation: 0,
      humidity: 66,
      wind: 16
    }
  },
  
  // Debug mode for testing
  DEBUG_MODE: false
};

// Instructions for getting your API key:
// 1. Go to https://openweathermap.org/api
// 2. Sign up for a free account
// 3. Go to "My API keys" section
// 4. Copy your API key and replace 'YOUR_OPENWEATHERMAP_API_KEY' above
// 5. The free tier allows 1000 calls per day
