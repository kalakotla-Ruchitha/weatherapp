const API_KEY = "2205334e204d4ad092f50234263101 ";


function getCityWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    fetchWeather(city);
     cityInput.value = "";
}

async function fetchWeather(city) {
    const loader = document.getElementById("loader");
    loader.classList.remove("d-none");

    const API = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=5`;

    try {
        const res = await fetch(API);
        const data = await res.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        showCurrentWeather(data);
        showForecast(data.forecast.forecastday);

    } catch (error) {
        document.getElementById("currentWeather").innerHTML =
            `<p class="text-danger">❌ ${error.message}</p>`;
        document.getElementById("forecast").innerHTML = "";
    } finally {
        loader.classList.add("d-none");
    }
}

function showCurrentWeather(data) {
    document.getElementById("currentWeather").innerHTML = `
        <h4>${data.location.name}, ${data.location.country}</h4>
        <img src="${data.current.condition.icon}">
        <h1>${data.current.temp_c}°C</h1>
        <h5>${data.current.condition.text}</h5>
        <p>
            🌬 Wind: ${data.current.wind_kph} km/h <br>
            💧 Humidity: ${data.current.humidity}%
        </p>
    `;
}

function showForecast(days) {
    const forecastDiv = document.getElementById("forecast");
    forecastDiv.innerHTML = "";

    days.forEach((day, index) => {
        if (index === 0) return;

        forecastDiv.innerHTML += `
            <div class="col-6">
                <div class="forecast-card">
                    <small>${day.date}</small><br>
                    <img src="${day.day.condition.icon}">
                    <div>${day.day.avgtemp_c}°C</div>
                    <small>${day.day.condition.text}</small>
                </div>
            </div>
        `;
    });
}


