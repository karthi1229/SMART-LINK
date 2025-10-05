# Weather API Setup Instructions

## Overview
The SmartLink app now includes real-time weather data for your location. This guide will help you set up the weather functionality.

## Prerequisites
- A free OpenWeatherMap account
- Location permissions enabled on your device

## Step 1: Get Your API Key

1. **Visit OpenWeatherMap**
   - Go to [https://openweathermap.org/api](https://openweathermap.org/api)

2. **Sign Up for Free Account**
   - Click "Sign Up" 
   - Create an account with your email
   - Verify your email address

3. **Get Your API Key**
   - Log in to your account
   - Go to "My API keys" section
   - Copy your default API key (it may take a few minutes to activate)

## Step 2: Configure the API Key

1. **Open the Weather Configuration File**
   - Navigate to `src/config/weather.js`

2. **Replace the Placeholder**
   - Find the line: `API_KEY: 'YOUR_OPENWEATHERMAP_API_KEY'`
   - Replace `YOUR_OPENWEATHERMAP_API_KEY` with your actual API key

   Example:
   ```javascript
   API_KEY: 'abc123def456ghi789jkl012mno345pqr678stu901vwx234yz',
   ```

## Step 3: Test the Weather Functionality

1. **Run the App**
   - Start your Expo development server
   - Open the app on your device or simulator

2. **Grant Location Permission**
   - When prompted, allow location access
   - The app will fetch weather data for your current location

3. **Verify Weather Data**
   - Check the home screen for real weather information
   - Use the refresh button (↻) to update weather data

## Features

- **Real-time Weather**: Current temperature, conditions, and location
- **Weather Details**: Feels like temperature, humidity, wind speed, precipitation
- **Location-based**: Automatically detects your location
- **Refresh Button**: Manual refresh capability
- **Fallback Data**: Shows default data if API is unavailable

## API Limits

The free OpenWeatherMap tier includes:
- **1,000 API calls per day**
- **Current weather data**
- **5-day/3-hour forecast** (if needed later)

## Troubleshooting

### Weather Shows "Weather unavailable"
- Check if your API key is correctly configured
- Verify your internet connection
- Ensure the API key is activated (may take up to 10 minutes)

### Location Permission Denied
- Go to device settings
- Find the SmartLink app
- Enable location permissions
- Restart the app

### API Key Not Working
- Double-check the API key is correctly copied
- Ensure there are no extra spaces or characters
- Wait a few minutes for the key to activate
- Check your OpenWeatherMap account for any issues

## Alternative Weather APIs

If you prefer a different weather service, you can modify the `fetchWeatherData` function in `app/home.js` to use:
- **WeatherAPI.com**
- **AccuWeather API**
- **Weatherbit API**

## Support

If you encounter issues:
1. Check the console logs for error messages
2. Verify your API key is working at [OpenWeatherMap API test](https://openweathermap.org/current)
3. Ensure your device has internet connectivity
4. Check location permissions in device settings

