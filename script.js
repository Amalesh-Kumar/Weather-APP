const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherDiv = document.getElementById("weather");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (!city) {
    weatherDiv.innerHTML = "<p>Please enter a city</p>";
    return;
  }

  getWeather(city);
});

async function getWeather(city) {
  weatherDiv.innerHTML = "<p>Loading...</p>";

  try {
    const apiKey = "2e518db4987668886156c9df5d067238";

    const response = await fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

    const data = await response.json();
    updateBackground(data.weather[0].main);


    if (data.error) {
      weatherDiv.innerHTML = `<p>${data.error}</p>`;
      return;
    }

    weatherDiv.innerHTML = `
  <h2>${data.name}</h2>
  <p>🌡️ ${data.main.temp} °C</p>
  <p>☁️ ${data.weather[0].description}</p>
  <p>💧 Humidity: ${data.main.humidity}%</p>
  <p>🌬️ Wind: ${data.wind.speed} m/s</p>
`;

  } catch (err) {
    weatherDiv.innerHTML = "<p>Server error</p>";
  }
}

function updateBackground(weatherMain) {
  const body = document.getElementById("body");

  // remove old classes
  body.className = "";

  switch (weatherMain) {
    case "Clear":
      body.classList.add("sunny");
      break;

    case "Clouds":
      body.classList.add("cloudy");
      break;

    case "Rain":
    case "Drizzle":
      body.classList.add("rainy");
      break;

    case "Snow":
      body.classList.add("snowy");
      break;

    case "Thunderstorm":
      body.classList.add("thunder");
      break;

    case "Mist":
    case "Fog":
    case "Haze":
      body.classList.add("foggy");
      break;

    default:
      body.classList.add("sunny");
  }
}

