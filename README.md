# Weather Tracker

A simple Node.js CLI application to fetch current weather data for a given city.

## Installation

1. Clone or download this repository.
2. Run `npm install` to install dependencies (none required for basic functionality).

## Setup

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Set the API key as an environment variable:
   ```bash
   export WEATHER_API_KEY=your_api_key_here
   ```
   Or replace `'your_api_key_here'` in `index.js` with your actual API key.

## Usage

Run the application with a city name:

```bash
node index.js London
```

Or make it executable:

```bash
chmod +x index.js
./index.js London
```

Or use npm script:

```bash
npm start London
```

## Example Output

```
Weather in London, GB:
Description: clear sky
Temperature: 15°C (feels like 14°C)
Humidity: 72%
Wind Speed: 3.5 m/s
```

## Requirements

- Node.js 18+ (for built-in fetch API)