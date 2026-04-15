'use strict';
const API_KEY = '39596c73782eacaa1293839dfd69a243';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const taiwanCities = {
    'Taipei': { name: '台北', lat: 25.0330, lon: 121.5654 },
    'Taichung': { name: '台中', lat: 24.1477, lon: 120.6736 },
    'Kaohsiung': { name: '高雄', lat: 22.6163, lon: 120.3006 }
};

const iconMap = {
    '01d': '☀️', '01n': '🌙', '02d': '⛅', '02n': '🌤️',
    '03d': '☁️', '03n': '☁️', '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️', '10d': '🌦️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️', '13d': '❄️', '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️'
};

async function fetchWeather(lat, lon, cityName) {
    try {
        const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=zh_tw`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (response.ok) {
            displayWeather(data, cityName);
        } else {
            document.getElementById('weather-info').innerHTML = '<p style="color:red;">無法獲取天氣數據</p>';
        }
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('weather-info').innerHTML = '<p style="color:red;">錯誤: ' + error.message + '</p>';
    }
}

function displayWeather(data, cityName) {
    const icon = iconMap[data.weather[0].icon] || '🌤️';
    const html = `
        <div style="text-align: center;">
            <h2>${cityName}</h2>
            <p style="font-size: 3em;">${icon}</p>
            <h3 style="color: #667eea; font-size: 2em; margin: 10px 0;">${Math.round(data.main.temp)}°C</h3>
            <p style="font-size: 1.2em; text-transform: capitalize; color: #666;">${data.weather[0].description}</p>
            <hr style="border: 1px solid #eee; margin: 20px 0;">
            <p>💧 濕度: <strong>${data.main.humidity}%</strong></p>
            <p>💨 風速: <strong>${data.wind.speed} m/s</strong></p>
            <p>🌡️ 體感溫度: <strong>${Math.round(data.main.feels_like)}°C</strong></p>
        </div>
    `;
    document.getElementById('weather-info').innerHTML = html;
}

function selectCity(cityKey) {
    const city = taiwanCities[cityKey];
    fetchWeather(city.lat, city.lon, city.name);
}

window.addEventListener('DOMContentLoaded', function() {
    selectCity('Taipei');
});
