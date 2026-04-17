export interface WeatherData {
    city: string;
    temperature: number;
    humidity: number;
    description: string;
    timestamp: string;
}

interface CacheItem {
    data: WeatherData;
    timestamp: number;
}

const CACHE_DURATION = 10 * 60 * 1000;
const SUPPORTED_CITIES = [
    "seoul",
    "busan",
    "daegu",
    "incheon",
    "gwangju",
    "daejeon",
    "ulsan",
];
const WEATHER_DESCRIPTIONS = ["Sunny", "Cloudy", "Rainy", "Windy"];
const weatherCache = new Map<string, CacheItem>();

export function listSupportedCities() {
    return [...SUPPORTED_CITIES];
}

export function getCacheStatus() {
    return Array.from(weatherCache.entries()).map(([city, item]) => ({
        city,
        age: Math.round((Date.now() - item.timestamp) / 1000),
        data: item.data,
    }));
}

export function clearWeatherCache() {
    weatherCache.clear();
}

export function isWeatherCached(city: string) {
    return weatherCache.has(city.toLowerCase());
}

export async function getWeatherData(city: string): Promise<WeatherData> {
    const normalizedCity = city.toLowerCase();

    if (!SUPPORTED_CITIES.includes(normalizedCity)) {
        throw new Error("UNSUPPORTED_CITY");
    }

    const cached = weatherCache.get(normalizedCity);

    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        console.log(`Returning cached weather data for ${normalizedCity}`);
        return cached.data;
    }

    const weatherData: WeatherData = {
        city: normalizedCity,
        temperature: Math.round(Math.random() * 30 + 10),
        humidity: Math.round(Math.random() * 50 + 30),
        description:
            WEATHER_DESCRIPTIONS[
                Math.floor(Math.random() * WEATHER_DESCRIPTIONS.length)
            ],
        timestamp: new Date().toISOString(),
    };

    weatherCache.set(normalizedCity, {
        data: weatherData,
        timestamp: Date.now(),
    });

    console.log(`Fetched fresh weather data for ${normalizedCity}`);
    return weatherData;
}
