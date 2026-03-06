const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

async function getWeather(city) {
  try {
    weatherResult.innerHTML = "<p>Loading weather data...</p>";

    // Free API from wttr.in (no API key needed)
    const response = await fetch(`https://wttr.in/${city}?format=j1`);

    if (!response.ok) {
      throw new Error("Failed to fetch weather data.");
    }

    const data = await response.json();

    const current = data.current_condition[0];
    const area = data.nearest_area[0];

    const temperature = current.temp_C;
    const description = current.weatherDesc[0].value;
    const humidity = current.humidity;
    const feelsLike = current.FeelsLikeC;
    const location = area.areaName[0].value;
    const country = area.country[0].value;

    weatherResult.innerHTML = `
      <h2>${location}, ${country}</h2>
      <p><strong>Temperature:</strong> ${temperature}°C</p>
      <p><strong>Condition:</strong> ${description}</p>
      <p><strong>Humidity:</strong> ${humidity}%</p>
      <p><strong>Feels Like:</strong> ${feelsLike}°C</p>
    `;
  } catch (error) {
    weatherResult.innerHTML = `
      <p class="error">Could not get weather data. Please try again.</p>
    `;
    console.error("Weather fetch error:", error);
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (city === "") {
    weatherResult.innerHTML = `<p class="error">Please enter a city name.</p>`;
    return;
  }

  getWeather(city);
});

cityInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});