// PRACTICAL 7: WEATHER APP
// Main idea: Use fetch() to get live data from an API and show it on the page.
// No import is needed because fetch() is already available in modern browsers.

// Get the form, input, status area, and weather output elements.
const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const statusText = document.getElementById("status");
const weatherResult = document.getElementById("weatherResult");
const placeName = document.getElementById("placeName");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const windSpeed = document.getElementById("windSpeed");
const condition = document.getElementById("condition");

// Convert weather codes into words that beginners can understand.
const weatherDescriptions = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Moderate rain showers",
  82: "Heavy rain showers",
  95: "Thunderstorm"
};

// First API call: turn a city name into latitude and longitude.
async function findLocation(cityName) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
  const response = await fetch(url);

  // Stop if the server did not return a successful response.
  if (!response.ok) {
    throw new Error("Location service request failed.");
  }

  // Convert the JSON response into a JavaScript object.
  const data = await response.json();

  // Return null when no matching city is found.
  if (!data.results || data.results.length === 0) {
    return null;
  }

  return data.results[0];
}

// Second API call: get current weather using latitude and longitude.
async function getCurrentWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=celsius&wind_speed_unit=kmh`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Weather request failed.");
  }

  return response.json();
}

// Run the complete weather search when the form is submitted.
weatherForm.addEventListener("submit", async function (event) {
  event.preventDefault(); // Keep the page from refreshing.

  const cityName = cityInput.value.trim();

  // Do not call the API if the input box is empty.
  if (cityName === "") {
    statusText.textContent = "Please enter a city name.";
    weatherResult.hidden = true;
    return;
  }

  statusText.textContent = "Loading weather...";
  weatherResult.hidden = true;

  try {
    // Step 1: Find the city's coordinates.
    const location = await findLocation(cityName);

    if (location === null) {
      statusText.textContent = "City not found. Try a more specific city name.";
      return;
    }

    // Step 2: Use the coordinates to get weather data.
    const weatherData = await getCurrentWeather(location.latitude, location.longitude);
    const current = weatherData.current;

    // Step 3: Show the returned data on the webpage.
    placeName.textContent = `${location.name}, ${location.country}`;
    temperature.textContent = `${current.temperature_2m} °C`;
    feelsLike.textContent = `${current.apparent_temperature} °C`;
    windSpeed.textContent = `${current.wind_speed_10m} km/h`;
    condition.textContent = weatherDescriptions[current.weather_code] || `Weather code ${current.weather_code}`;

    weatherResult.hidden = false;
    statusText.textContent = "Weather loaded successfully.";
  } catch (error) {
    // Show a simple message if the network or API request fails.
    console.error(error);
    statusText.textContent = "Could not load weather. Check your internet connection and try again.";
    weatherResult.hidden = true;
  }
});
