#!/usr/bin/env node

const city = process.argv[2];

if (!city) {
  console.log('Usage: node index.js <city>');
  console.log('Example: node index.js London');
  process.exit(1);
}

const apiKey = process.env.WEATHER_API_KEY || '8b682a48bbdb5d5c0d1862831816654b'; // Replace with your OpenWeatherMap API key

if (apiKey === 'your_api_key_here') {
  console.log('Please set your OpenWeatherMap API key.');
  console.log('Get one at https://openweathermap.org/api');
  console.log('Then set it as environment variable WEATHER_API_KEY or replace in the code.');
  process.exit(1);
}

const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

fetch(url)
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    if (data.cod !== 200) {
      console.log('Error:', data.message);
      return;
    }
    const weather = data.weather[0];
    const main = data.main;
    console.log(`Weather in ${data.name}, ${data.sys.country}:`);
    console.log(`Description: ${weather.description}`);
    console.log(`Temperature: ${main.temp}°C (feels like ${main.feels_like}°C)`);
    console.log(`Humidity: ${main.humidity}%`);
    console.log(`Wind Speed: ${data.wind.speed} m/s`);
  })
  .catch(error => {
    console.error('Error fetching weather data:', error.message);
  });