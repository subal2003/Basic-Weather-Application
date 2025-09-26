// get access loader and other
const loader = document.getElementById("loader");
const weatherIcon = document.getElementById("weatherIcon"),
    cityName = document.getElementById("cityName"),
    temperature = document.getElementById("temperature"),
    description = document.getElementById("description"),
    feelsLike = document.getElementById("feelsLike"),
    time = document.getElementById("time");
    // countryCode = document.getElementById("countryCode");

// Listen for Enter key on input
document.getElementById("cityInput").addEventListener("keyup", function (event) {
    if (event.key === "Enter") {  // check if Enter was pressed
        getWeather(); // call the function
    }
});

// Function to fetch weather from OpenWeatherMap API
async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "2695e2329926772d89057c9808a3bcb9"; // Replace with your OpenWeatherMap API key

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    // Show loader
    loader.style.display = "block";
    // hide cityName, weatherIcon, temprature
    weatherIcon.style.display = "none";
    cityName.style.display = "none";
    temperature.style.display = "none";
    feelsLike.style.display = "none";
    description.style.display = "none";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found!");
        const data = await response.json();

        // console.log(data);

        //Update city name, temperature, weather icon, description, feels-like
        cityName.innerText = `${data.name}`;
        // countryCode.innerText = `${data.sys.country}`;
        temperature.innerText = `${Math.round(data.main.temp)}°C`;
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        description.innerText = data.weather[0].description;
        feelsLike.innerText = `feels like : ${data.main.feels_like}°C`;

    } catch (error) {
        alert(error.message);
    } finally {
        // Hide loader after fetching
        loader.style.display = "none";
        // Show cityName, weatherIcon, temprature
        weatherIcon.style.display = "block";
        cityName.style.display = "block";
        temperature.style.display = "block";
        feelsLike.style.display = "block";
        description.style.display = "block";
    }
}

// Function to update clock
function updateClock() {
    const now = new Date(); //Creates a new Date object. This contains the current time and date (based on your computer clock).
    let hours = now.getHours();    // gives 0–23
    let minutes = now.getMinutes(); // gives 0–59
    let ampm = hours >= 12 ? "PM" : "AM";   //If the hour is 12 or more → it's PM, otherwise AM.
    hours = hours % 12; //20 % 12 = 8 → so 20:00 becomes 8 PM.
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? "0" + minutes : minutes;  //If minutes = 7, it changes to "07"
    time.innerText = `${hours}:${minutes} ${ampm}`; //Create the final time string:

    // Format date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById("date").innerText = now.toLocaleDateString("en-US", options);
}

// Update clock every second
setInterval(updateClock, 1000); //1000ms = 1 second
updateClock(); // shows the clock immediately when the page loads