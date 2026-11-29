# Weather Dashboard

A React weather dashboard. Search a city and see current conditions, the next 24 hours in three-hour steps, and a five-day forecast, all from the OpenWeatherMap API.

**Live demo:** https://weather-dashboard-tan-eight.vercel.app/

## Features

- City search with loading and error states
- **Current weather**: temperature, feels like, description and icon
- **Details grid**: humidity, wind, pressure, visibility, sunrise and sunset
- **Hourly forecast**: the next 8 three-hour slots (24 hours)
- **Five-day forecast**: one reading per day, taken at midday
- Day and night icon sets mapped from OpenWeatherMap codes
- Responsive layout built with Tailwind CSS

## How it works

When you search, the app calls two endpoints in parallel:

- `/data/2.5/weather` for current conditions
- `/data/2.5/forecast` for the three-hourly forecast

The forecast list is then split in two: the first 8 entries become the hourly strip, and the entries at `12:00:00` become the daily cards.

## Run it locally

```bash
git clone https://github.com/Astronomox/Weather-Dashboard.git
cd Weather-Dashboard
npm install
npm run dev
```

Open http://localhost:5173.

## API key

The key is set as `API_KEY` at the top of `src/App.jsx`. To use your own, get a free key from https://openweathermap.org/api and replace it. For a public deployment, moving the key into an environment variable (`import.meta.env.VITE_OWM_KEY`) or a serverless proxy is the safer setup.

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Stack

React, Vite, Tailwind CSS, Font Awesome icons and the OpenWeatherMap API. Firebase is listed in `package.json` for future hosting or auth but is not used in the code yet.

## Related

[Weather-App](https://github.com/Astronomox/Weather-App) is the simpler single-file version.

Built by [Abdullahi Oriola](https://github.com/Astronomox).
