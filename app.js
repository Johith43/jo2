function WeatherApp() {
    this.apiKey = "YOUR_API_KEY";

    this.cityInput = document.getElementById("cityInput");
    this.searchBtn = document.getElementById("searchBtn");

    this.currentDiv = document.getElementById("currentWeather");
    this.forecastDiv = document.getElementById("forecast");

    this.searchBtn.addEventListener(
        "click",
        this.searchWeather.bind(this)
    );
}


// search button
WeatherApp.prototype.searchWeather = function () {

    const city = this.cityInput.value;

    const weatherURL =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;

    const forecastURL =
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`;


    Promise.all([
        fetch(weatherURL),
        fetch(forecastURL)
    ])
    .then(res =>
        Promise.all(res.map(r => r.json()))
    )
    .then(data => {

        this.showCurrent(data[0]);
        this.showForecast(data[1]);

    })
    .catch(err => console.log(err));
};



// show current weather
WeatherApp.prototype.showCurrent = function (data) {

    this.currentDiv.innerHTML = `
        <h3>${data.name}</h3>
        <p>Temp: ${data.main.temp} °C</p>
        <p>${data.weather[0].description}</p>
    `;
};



// show forecast
WeatherApp.prototype.showForecast = function (data) {

    this.forecastDiv.innerHTML = "";

    for (let i = 0; i < data.list.length; i += 8) {

        const day = data.list[i];

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <p>${day.dt_txt.split(" ")[0]}</p>
            <p>${day.main.temp} °C</p>
            <p>${day.weather[0].description}</p>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
        `;

        this.forecastDiv.appendChild(card);
    }
};


// start app
new WeatherApp();