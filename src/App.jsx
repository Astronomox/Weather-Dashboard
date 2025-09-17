import React, { useState } from 'react';

// OpenWeatherMap API Key
const API_KEY = 'a101d33a95e29eff4a1f7a4b8d090c8a';

// Mapping for weather icons
const weatherIcons = {
    '01d': 'fas fa-sun',
    '01n': 'fas fa-moon',
    '02d': 'fas fa-cloud-sun',
    '02n': 'fas fa-cloud-moon',
    '03d': 'fas fa-cloud',
    '03n': 'fas fa-cloud',
    '04d': 'fas fa-cloud',
    '04n': 'fas fa-cloud',
    '09d': 'fas fa-cloud-showers-heavy',
    '09n': 'fas fa-cloud-showers-heavy',
    '10d': 'fas fa-cloud-sun-rain',
    '10n': 'fas fa-cloud-moon-rain',
    '11d': 'fas fa-bolt',
    '11n': 'fas fa-bolt',
    '13d': 'fas fa-snowflake',
    '13n': 'fas fa-snowflake',
    '50d': 'fas fa-smog',
    '50n': 'fas fa-smog',
};

function App() {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [forecastData, setForecastData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeatherData = async (cityName) => {
        setLoading(true);
        setError(null);
        setWeatherData(null);
        setForecastData(null);

        try {
            const [weatherRes, forecastRes] = await Promise.all([
                fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`),
                fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`)
            ]);

            const [weatherData, forecastData] = await Promise.all([
                weatherRes.json(),
                forecastRes.json()
            ]);

            if (weatherData.cod !== 200) {
                throw new Error(weatherData.message);
            }
            if (forecastData.cod !== '200') {
                throw new Error(forecastData.message);
            }

            setWeatherData(weatherData);
            setForecastData(forecastData);
        } catch (err) {
            console.error("Error fetching weather data:", err);
            setError(`Could not retrieve weather data. ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (city.trim()) {
            fetchWeatherData(city.trim());
        }
    };

    const getDailyForecast = () => {
        if (!forecastData) return [];
        const daily = forecastData.list.filter(item => item.dt_txt.includes('12:00:00'));
        return daily.slice(0, 5);
    };

    const getHourlyForecast = () => {
        if (!forecastData) return [];
        return forecastData.list.slice(0, 8); // Next 24 hours (8 * 3-hour intervals)
    };

    const renderWeatherDetails = () => {
        if (!weatherData) return null;
        const details = [
            { icon: 'fas fa-tint', label: 'Humidity', value: `${weatherData.main.humidity}%` },
            { icon: 'fas fa-wind', label: 'Wind Status', value: `${weatherData.wind.speed.toFixed(1)} m/s` },
            { icon: 'fas fa-tachometer-alt', label: 'Pressure', value: `${weatherData.main.pressure} hPa` },
            { icon: 'fas fa-eye', label: 'Visibility', value: `${(weatherData.visibility / 1000).toFixed(1)} km` },
            { icon: 'fas fa-cloud', label: 'Cloudiness', value: `${weatherData.clouds.all}%` },
            { icon: 'fas fa-cloud-showers-heavy', label: 'Chance of Rain', value: `${Math.round(forecastData.list[0].pop * 100)}%` },
            { icon: 'fas fa-sun', label: 'Sunrise', value: new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) },
            { icon: 'fas fa-moon', label: 'Sunset', value: new Date(weatherData.sys.sunset * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) }
        ];

        return details.map((item, index) => (
            <div key={index} className="card p-4 space-y-2">
                <i className={`${item.icon} text-lg text-blue-400`}></i>
                <h3 className="text-gray-400 text-sm">{item.label}</h3>
                <p className="text-2xl font-semibold">{item.value}</p>
            </div>
        ));
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-4 md:p-8 bg-gray-900 text-gray-100">
            <style>
                {`
                .text-gradient {
                    background-image: linear-gradient(to right, #6EE7B7, #3B82F6);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .loading-spinner {
                    border: 4px solid rgba(255, 255, 255, 0.2);
                    border-top: 4px solid #fff;
                    border-radius: 50%;
                    width: 24px;
                    height: 24px;
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .scroll-container {
                    overflow-x: auto;
                    -webkit-overflow-scrolling: touch;
                    scrollbar-width: none;
                    -ms-overflow-style: none;
                }
                .scroll-container::-webkit-scrollbar {
                    display: none;
                }
                .card {
                    background-color: #1F2937;
                    border-radius: 12px;
                    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
                }
                `}
            </style>
            
            {/* Header & Search */}
            <header className="w-full max-w-5xl mb-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-2">
                    <h1 className="text-3xl font-bold text-gradient">Weather Dashboard</h1>
                    <i className="fas fa-cloud-sun text-xl text-blue-400"></i>
                </div>
                <form onSubmit={handleSearch} className="flex items-center space-x-2 w-full max-w-sm">
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter city..."
                        className="w-full px-4 py-2 bg-gray-700 text-white placeholder-gray-400 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-md">
                        Search
                    </button>
                </form>
            </header>
            
            {/* Main Content Layout */}
            <div className="w-full max-w-5xl flex flex-col gap-6">
                
                {/* Weather Information & Forecasts */}
                <div className="flex flex-col flex-grow gap-6">
                    {/* Loading & Error States */}
                    {loading && (
                        <div className="flex flex-col justify-center items-center p-8 space-y-4">
                            <div className="loading-spinner"></div>
                            <p>Loading weather data...</p>
                        </div>
                    )}
                    {error && (
                        <div className="p-8 text-center text-red-400 font-semibold">
                            {error}
                        </div>
                    )}

                    {!loading && !error && weatherData && forecastData && (
                        <>
                            {/* Today's Weather & 5-Day Forecast - Side-by-side on large screens */}
                            <div className="flex flex-col md:flex-row gap-6">
                                {/* Today's Weather Card */}
                                <div className="card p-6 flex-grow md:w-2/5 space-y-4">
                                    <div className="flex justify-between items-center">
                                        <h2 className="text-lg font-semibold">Today</h2>
                                    </div>
                                    <div className="flex flex-col items-center justify-center text-center space-y-2">
                                        <p className="text-xl font-bold">{weatherData.name}, {weatherData.sys.country}</p>
                                        <div className="flex items-center justify-center space-x-4">
                                            <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} alt="Weather Icon" className="w-24 h-24"/>
                                            <p className="text-6xl font-extrabold">{Math.round(weatherData.main.temp)}°C</p>
                                        </div>
                                        <p className="text-lg capitalize">{weatherData.weather[0].description}</p>
                                        <p className="text-sm text-gray-400">Real Feel {Math.round(weatherData.main.feels_like)}°C</p>
                                    </div>
                                </div>

                                {/* 5-Day Forecast Card */}
                                <div className="card p-6 flex-grow md:w-3/5 space-y-4">
                                    <h2 className="text-lg font-semibold">5-Day Forecast</h2>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
                                        {getDailyForecast().map((item, index) => (
                                            <div key={index} className="p-4 bg-gray-800 rounded-lg space-y-2">
                                                <p className="font-medium text-gray-300">{new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}</p>
                                                <img src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`} alt="Forecast Icon" className="w-12 h-12 mx-auto"/>
                                                <p className="text-sm font-semibold">{Math.round(item.main.temp_max)}° / {Math.round(item.main.temp_min)}°</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Hourly Chance of Rain Card */}
                            <div className="card p-6 space-y-4">
                                <h2 className="text-lg font-semibold">Hourly Chance of Rain</h2>
                                <div className="scroll-container flex space-x-4">
                                    {getHourlyForecast().map((item, index) => (
                                        <div key={index} className="flex-shrink-0 text-center w-24 p-2">
                                            <p className="text-sm text-gray-400">{new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: '2-digit', hour12: true })}</p>
                                            <img src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`} alt="Forecast Icon" className="w-12 h-12 mx-auto"/>
                                            <p className="font-semibold">{Math.round(item.pop * 100)}%</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Weather Details Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                {renderWeatherDetails()}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default App;
