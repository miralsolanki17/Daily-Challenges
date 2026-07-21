const weather = {
  city: "Ahmedabad",
  temperature: "32°C",
  condition: "Cloudy",
  humidity: "60%",
  wind: "12 km/h",
};

const search = document.querySelector(".search");
const city = document.querySelector("#city");
const card = document.querySelector(".card");

search.addEventListener("click", getWeather);

function showWeather() {
  if (city.value == "") {
    card.innerText = "Please enter Valid City";
  } else {
    card.innerText = `city: ${city.value}
     temperature: ${weather.temperature}
     condition: ${weather.condition}
    humidity: ${weather.humidity}
    wind: ${weather.wind}`;
  }
}

async function getWeather() {
  if (city.value.trim() === "") {
    card.innerText = "❌ Please enter a city name.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=7ea11ce2d64aaad7c3b614795b93dcbd&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    card.innerText = `
City: ${data.name}
Country: ${data.sys.country}
Temperature: ${data.main.temp} °C
Feels Like: ${data.main.feels_like} °C
Condition: ${data.weather[0].main}
Description: ${data.weather[0].description}
Humidity: ${data.main.humidity}%
Wind Speed: ${data.wind.speed} m/s
`;
  } catch (error) {
    card.innerText = "❌ City not found!";
    console.error(error);
  }
}
