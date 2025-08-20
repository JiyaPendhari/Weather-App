document.getElementById("getWeatherBtn").addEventListener("click", getWeather);

document.getElementById("locationInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    getWeather();
  }
});

async function getWeather() {
  const location = document.getElementById("locationInput").value.trim();
  const resultDiv = document.getElementById("result");

  if (!location) {
    resultDiv.innerHTML = '<p class="error">Please enter a location.</p>';
    return;
  }

  const apiKey = "e22c660fd1c8a1cec75c0623b8d970fb";  // Your API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Location not found");
    }

    const data = await response.json();

    resultDiv.innerHTML = `
      <div class="weather-result">
        <h2>${data.name}, ${data.sys.country}</h2>
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity} %</p>
        <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
      </div>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
  }
}
