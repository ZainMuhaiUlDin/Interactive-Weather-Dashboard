// Selecting all DOM Elements

const searchInput = document.querySelector(".search-input");
const searchButton = document.querySelector(".search-btn");

const cityName = document.querySelector(".city-name");
const currentDate = document.querySelector(".current-date");
const weatherIcon = document.querySelector(".weather-icon");

const temperature = document.querySelector(".temperature");
const feelsLike = document.querySelector(".feels-like");
const condition = document.querySelector(".condition");

const humidity = document.querySelector(".humidity-value");
const wind = document.querySelector(".wind-value");
const pressure = document.querySelector(".pressure-value");
const visibility = document.querySelector(".visibility-value");

const forecastContainer = document.querySelector(".forecast-cards");

const factText = document.querySelector(".fact-text");

const lastCity = document.querySelector(".last-city");

const skyStrip = document.querySelector(".sky-strip");

const locationButton = document.querySelector(".location-btn");

const loading = document.querySelector(".loading");

const unitButtons = document.querySelectorAll(".unit-toggle button");

// Openweather API Integration

const API_KEY = "f7488271e43d32cb8ad88cc159dc09ff";
const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

// State

let isCelsius = true;
let currentWeatherData = null;

// Loading helpers

function showLoading() {
    if (loading) loading.style.display = "block";
}
function hideLoading() {
    if (loading) loading.style.display = "none";
}

// Current Weather Fetching

async function fetchWeather(city) {
    showLoading();
    try {
        const response = await fetch(
            `${WEATHER_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error(
                    "Invalid or inactive API key. Double-check your key in index.js, and note new OpenWeather keys can take up to 2 hours to activate."
                );
            }
            if (response.status === 404) {
                throw new Error(`"${city}" not found. Check the spelling.`);
            }
            throw new Error(`Weather request failed (status ${response.status}).`);
        }

        const data = await response.json();
        currentWeatherData = data;
        displayWeather(data);
        updateSky(data.weather[0].main);
        fetchForecast(city);

        // Remember last searched city
        localStorage.setItem("lastCity", city);
        if (lastCity) lastCity.textContent = city;
    } catch (error) {
        cityName.textContent = "City Not Found";
        temperature.textContent = "--";
        condition.textContent = "Please try again.";
        alert(error.message);
    } finally {
        hideLoading();
    }
}

// Fetch weather by coordinates (geolocation)

async function fetchWeatherByLocation(latitude, longitude) {
    showLoading();
    try {
        const response = await fetch(
            `${WEATHER_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error(
                    "Invalid or inactive API key. Double-check your key in index.js, and note new OpenWeather keys can take up to 2 hours to activate."
                );
            }
            throw new Error("Unable to get weather.");
        }

        const data = await response.json();
        currentWeatherData = data;
        displayWeather(data);
        updateSky(data.weather[0].main);
        fetchForecast(data.name);

        localStorage.setItem("lastCity", data.name);
        if (lastCity) lastCity.textContent = data.name;
    } catch (error) {
        alert("Unable to get weather.");
    } finally {
        hideLoading();
    }
}

// Display Current Weather

function displayWeather(data) {
    cityName.textContent = data.name;
    currentDate.textContent = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
    });

    temperature.textContent = convertTemperature(data.main.temp);
    feelsLike.textContent =
        "Feels like " + convertTemperature(data.main.feels_like);
    condition.textContent = data.weather[0].main;

    humidity.textContent = data.main.humidity + "%";
    wind.textContent = data.wind.speed + " m/s";
    pressure.textContent = data.main.pressure + " hPa";
    visibility.textContent = data.visibility / 1000 + " km";

    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
}

// Temperature unit conversion

function convertTemperature(temp) {
    return isCelsius
        ? `${Math.round(temp)}°C`
        : `${Math.round((temp * 9) / 5 + 32)}°F`;
}

// 5-Day Forecast Fetching

async function fetchForecast(city) {
    try {
        const response = await fetch(
            `${FORECAST_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("Forecast not found");
        }

        const data = await response.json();
        displayForecast(data.list);
    } catch (error) {
        console.log(error);
    }
}

// Display Forecast

function displayForecast(list) {
    forecastContainer.innerHTML = "";

    const dailyForecast = list.filter((item) => item.dt_txt.includes("12:00:00"));

    dailyForecast.forEach((day) => {
        const card = document.createElement("div");
        card.className = "day";
        card.innerHTML = `
            <h4>${new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" })}</h4>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" alt="${day.weather[0].description}">
            <p>${Math.round(day.main.temp)}°C</p>
            <small>${day.weather[0].main}</small>
        `;
        forecastContainer.appendChild(card);
    });
}

// Dynamic Sky Strip color based on weather

function updateSky(weather) {
    if (weather.includes("Clear")) {
        skyStrip.style.background = "linear-gradient(90deg,#ffb347,#ffcc33,#87CEEB)";
    } else if (weather.includes("Rain")) {
        skyStrip.style.background = "linear-gradient(90deg,#2C3E50,#4CA1AF)";
    } else if (weather.includes("Cloud")) {
        skyStrip.style.background = "linear-gradient(90deg,#757F9A,#D7DDE8)";
    } else {
        skyStrip.style.background = "linear-gradient(90deg,#0F2027,#203A43,#2C5364)";
    }
}

// Rotating Weather Facts

const facts = [
    "Lightning is five times hotter than the Sun's surface.",
    "Clouds can weigh hundreds of tons.",
    "Rain can fall at 35 km/h.",
    "Snow is actually transparent.",
];

let factIndex = 0;
setInterval(() => {
    factIndex = (factIndex + 1) % facts.length;
    factText.textContent = facts[factIndex];
}, 8000);

// Search Functionality

searchButton.addEventListener("click", () => {
    const city = searchInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
});

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const city = searchInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    }
});

// Geolocation Button

locationButton.addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeatherByLocation(latitude, longitude);
        },
        () => {
            alert("Location permission denied.");
        }
    );
});

// °C / °F Toggle

unitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        isCelsius = button.dataset.unit === "C";
        unitButtons.forEach((b) => b.classList.remove("active"));
        button.classList.add("active");
        if (currentWeatherData) displayWeather(currentWeatherData);
    });
});

// App Initialization

window.addEventListener("DOMContentLoaded", () => {
    const savedCity = localStorage.getItem("lastCity");
    if (savedCity) {
        if (lastCity) lastCity.textContent = savedCity;
        fetchWeather(savedCity);
    } else {
        fetchWeather("Lahore");
    }
});
