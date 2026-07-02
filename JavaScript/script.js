const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll("nav ul li a");
const reservationForm = document.getElementById("reservationForm");
const reservationMessage = document.getElementById("reservationMessage");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
});

if (reservationForm) {
    reservationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(reservationForm);
        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const phone = formData.get("phone").trim();
        const date = formData.get("date");
        const time = formData.get("time");

        if (!name || !email || !phone || !date || !time) {
            reservationMessage.textContent = "Please complete all required fields before sending your request.";
            reservationMessage.classList.add("error");
            return;
        }

        reservationMessage.textContent = `Thanks ${name}! Your request for ${date} at ${time} has been received. We'll confirm availability soon.`;
        reservationMessage.classList.remove("error");
        reservationForm.reset();

        setTimeout(() => {
            modal.style.display = "none";
            reservationMessage.textContent = "";
        }, 1500);
    });
}

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});

const modal = document.getElementById("reservationModal");
const openBtn = document.getElementById("openReservation");
const closeBtn = document.querySelector(".close-btn");

openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target == modal) {
        modal.style.display = "none";
    }
});

async function getWeather(){

    // Kathmandu
    navigator.geolocation.getCurrentPosition(async (position) => {

    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m`;

    const response = await fetch(url);
    const data = await response.json();

    document.getElementById("temperature").textContent =
        `${data.current.temperature_2m}°C`;
        

});

    
    // const url =
    //     "https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.3240&current_weather=true&timezone=Asia%2FKathmandu";

    // const response = await fetch(url);

    // const data = await response.json();

    // const weather = data.current_weather || {};
    // document.getElementById("temperature").innerHTML =
    //     (weather.temperature ?? "--") + "°C";

    let code = weather.weathercode ?? 0;

    let text = "Clear";
    let icon = "☀️";

    if(code >= 1 && code <= 3){
        text="Cloudy";
        icon="☁️";
    }

    if(code >=45){
        text="Fog";
        icon="🌫️";
    }

    if(code >=51){
        text="Rain";
        icon="🌧️";
    }

    if(code >=80){
        text="Snow";
        icon="❄️";
    }

    document.getElementById("weatherText").innerHTML=text;

    document.querySelector(".weather-icon").innerHTML=icon;

}

getWeather();

// Update every minute
setInterval(getWeather,60000);
async function loadWeather(){

    const url =
    "https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.3240&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m";

    try{

        const response = await fetch(url);

        const data = await response.json();

        document.getElementById("temp").innerHTML =
            data.current.temperature_2m + "°C";

        document.getElementById("wind").innerHTML =
            data.current.wind_speed_10m + " km/h";

        document.getElementById("direction").innerHTML =
            data.current.wind_direction_10m + "°";

        let code = data.current.weather_code;

        let condition = "Clear Sky";
        let icon = "☀️";

        if(code >=1 && code <=3){
            condition="Partly Cloudy";
            icon="⛅";
        }

        if(code >=45){
            condition="Fog";
            icon="🌫️";
        }

        if(code >=51){
            condition="Rain";
            icon="🌧️";
        }

        if(code >=71){
            condition="Snow";
            icon="❄️";
        }

        if(code >=95){
            condition="Thunderstorm";
            icon="⛈️";
        }

        document.getElementById("condition").innerHTML = condition;
        document.getElementById("weatherIcon").innerHTML = icon;

        document.getElementById("updated").innerHTML =
            "Last updated: " +
            new Date().toLocaleTimeString();

    }
    catch(error){

        document.getElementById("condition").innerHTML =
            "Unable to load weather.";

    }

}

loadWeather();

// Check for new weather every minute
setInterval(loadWeather,60000);

// Fade animation on scroll

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

cards.forEach(card => observer.observe(card));