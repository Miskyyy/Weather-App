const apiKey = "ce3f49438ba127c4cfa01770f72e59e7";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchbox = document.querySelector(".search input")
const searchbtn = document.querySelector(".search button")
const weatherIcon = document.querySelector(".weather-icon")





async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if (response.status == 404) {
        document.querySelector(".error").computedStyleMap.display = "block";
        document.querySelector(".weather").computedStyleMap.display = "none";
    }
    else {
        var data = await response.json()
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + " °C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";


        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "img/clouds.png"
        }
        else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "img/clear.png"
        }
        else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "img/rain.png"
        }
        else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "img/drizzle.png"
        }
        else if (data.weather[0].main == "clouds") {
            weatherIcon.src = "img/clouds.png"
        }
        else if (data.weather[0].main == "Snow") {
            weatherIcon.src = "img/snow.png"
        }
        else if
            (data.weather[0].main == "Snow") {
            weatherIcon.src = "img/snow.png"
        }
            document.querySelector(".error").computedStyleMap.display = "none";
    }

}


searchbtn.addEventListener("click", () => {
    checkWeather(searchbox.value);
}
)


