import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { WeatherSuccess, WeatherFailure } from "../ReduxWeather/action";

export default function Weather() {
    const [city, setCity] = useState("Tanger");
    const [error, setError] = useState(null);
    const dispatch = useDispatch();

    const cities = {
        Tanger: { latitude: 35.7669, longitude: -5.8011 },
        Casablanca: { latitude: 33.5731, longitude: -7.5898 },
        Marrakech: { latitude: 31.6295, longitude: -7.9811 },
        Berlin: { latitude: 52.5200, longitude: 13.4050 },
    };

    useEffect(() => {
        const { latitude, longitude } = cities[city];
        axios.get(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        )
            .then((res) => {
                const currentWeather = res.data.current_weather;
                dispatch(WeatherSuccess(currentWeather));
            })
            .catch(() => {
                setError("Failed to fetch data");
                dispatch(WeatherFailure("Failed to fetch data"));
            });
    }, [dispatch, city]);

    const weather = useSelector((state) => state.weather);

    const getWeatherIcon = (weatherCode) => {
        if ([0, 1, 2].includes(weatherCode)) return "https://img.icons8.com/emoji/48/000000/sun-emoji.png"; 
        if ([3, 45].includes(weatherCode)) return "https://img.icons8.com/emoji/48/000000/cloud.png"; 
        if ([51, 61, 63, 65].includes(weatherCode)) return "https://img.icons8.com/emoji/48/000000/cloud-with-rain.png"; 
        if ([71, 73, 75].includes(weatherCode)) return "https://img.icons8.com/emoji/48/000000/snowflake.png"; 
        if ([95, 96, 99].includes(weatherCode)) return "https://img.icons8.com/emoji/48/000000/cloud-with-lightning.png"; 
        return "https://img.icons8.com/emoji/48/000000/sun-emoji.png"; 
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-3xl font-bold mb-6">Weather App</h1>

            <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="block w-full max-w-xs px-4 py-2 mb-6 text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
                {Object.keys(cities).map((c) => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>

            <div className="text-center">
                {error ? (
                    <p className="text-red-500">{error}</p>
                ) : weather ? (
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <p className="text-xl font-semibold mb-2">City: {city}</p>
                        <p className="mb-1">Temperature: {weather.temperature} °C</p>
                        <p className="mb-1">Wind Speed: {weather.windspeed} km/h</p>
                        <p className="mb-4">Weather Code: {weather.weathercode}</p>
                        <img
                            src={getWeatherIcon(weather.weathercode)}
                            alt="Weather condition"
                            className="mx-auto w-16 h-16"
                        />
                    </div>
                ) : (
                    <p>Loading...</p>
                )}
            </div>
        </div>
    );
}
