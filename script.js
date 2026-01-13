const apiKey = "767c2d3eb7ce64b2a218956b997e5322 "; 

function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Enter city name!");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.cod !== 200) {
                document.getElementById("error").innerText = "City not found!";
                return;
            }

            document.getElementById("error").innerText = "";

            document.getElementById("weatherBox").classList.remove("hidden");

            document.getElementById("city").innerText = data.name;
            document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
            document.getElementById("type").innerText = data.weather[0].main;
            document.getElementById("humidity").innerText = "💧 Humidity: " + data.main.humidity + "%";
            document.getElementById("wind").innerText = "🌬️ Wind: " + data.wind.speed + " km/h";

            const weatherMain = data.weather[0].main.toLowerCase();
            const icon = document.getElementById("weatherIcon");

            if (weatherMain.includes("cloud")) {
                icon.className = "fa-solid fa-cloud weather-icon";
            } else if (weatherMain.includes("rain")) {
                icon.className = "fa-solid fa-cloud-rain weather-icon";
            } else if (weatherMain.includes("clear")) {
                icon.className = "fa-solid fa-sun weather-icon";
            } else if (weatherMain.includes("snow")) {
                icon.className = "fa-solid fa-snowflake weather-icon";
            } else if (weatherMain.includes("storm") || weatherMain.includes("thunder")) {
                icon.className = "fa-solid fa-bolt weather-icon";
            } else {
                icon.className = "fa-solid fa-smog weather-icon";
            }
        });
}
