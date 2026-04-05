alert("JS working");
const apiKey = "YOUR_REAL_API_KEY"; // Replace with your actual OpenWeatherMap API key

document.getElementById("weatherBtn").addEventListener("click", getWeather);

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    if (apiKey === "YOUR_REAL_API_KEY") {
        // Mock data for demonstration
        const mockData = {
            main: { temp: Math.floor(Math.random() * 30) + 10, humidity: Math.floor(Math.random() * 50) + 30 },
            weather: [{ description: ["clear sky", "few clouds", "scattered clouds", "broken clouds", "shower rain", "rain", "thunderstorm", "snow", "mist"][Math.floor(Math.random() * 9)] }]
        };
        displayWeather(mockData, city);
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            if (data.cod !== 200) {
                alert(`Error: ${data.message || "City not found"}`);
                return;
            }
            displayWeather(data);
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
            alert("Error fetching weather data. Check your internet connection and API key.");
        });
}

function displayWeather(data) {
    document.getElementById("temp").innerText = `Temperature: ${data.main.temp} °C`;
    document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
    document.getElementById("desc").innerText = `Condition: ${data.weather[0].description}`;
}
