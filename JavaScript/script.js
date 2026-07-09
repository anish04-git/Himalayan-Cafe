const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll(".nav-links li a");

const modal = document.getElementById("reservationModal");
const openBtn = document.getElementById("openReservation");
const closeBtn = document.querySelector(".close-btn");

const reservationForm = document.getElementById("reservationForm");
const reservationMessage = document.getElementById("reservationMessage");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        if (nav) nav.classList.toggle("open");
    });
}

if (reservationForm) {
    reservationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(reservationForm);
        const name = (formData.get("name") || "").toString().trim();
        const email = (formData.get("email") || "").toString().trim();
        const phone = (formData.get("phone") || "").toString().trim();
        const date = formData.get("date");
        const time = formData.get("time");

        if (!name || !email || !phone || !date || !time) {
            if (reservationMessage) {
                reservationMessage.textContent = "Please complete all required fields before sending your request.";
                reservationMessage.classList.add("error");
            }
            return;
        }

        if (reservationMessage) {
            reservationMessage.textContent = `Thanks ${name}! Your request for ${date} at ${time} has been received. We'll confirm availability soon.`;
            reservationMessage.classList.remove("error");
        }
        reservationForm.reset();

        setTimeout(() => {
            if (modal) modal.style.display = "none";
            if (reservationMessage) reservationMessage.textContent = "";
        }, 1500);
    });
}

if (navLinks) {
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (nav) nav.classList.remove("open");
        });
    });
}

if (openBtn && modal) {
    openBtn.addEventListener("click", () => {
        modal.style.display = "flex";
    });
}

if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });
}

window.addEventListener("click", (e) => {
    if (modal && e.target === modal) {
        modal.style.display = "none";
    }
});

// Weather loader (Open-Meteo)
const LAT = 34.6456; // Osaka, Tennoji
const LON = 135.5138;

const weatherCodes = {
    0: "☀️ Clear Sky",
    1: "🌤 Mainly Clear",
    2: "⛅ Partly Cloudy",
    3: "☁️ Cloudy",
    45: "🌫 Fog",
    48: "🌫 Fog",
    51: "🌦 Drizzle",
    53: "🌦 Moderate Drizzle",
    55: "🌧 Heavy Drizzle",
    61: "🌦 Light Rain",
    63: "🌧 Rain",
    65: "⛈ Heavy Rain",
    71: "❄️ Light Snow",
    73: "❄️ Snow",
    75: "🌨 Heavy Snow",
    80: "🌦 Rain Showers",
    81: "🌧 Heavy Showers",
    82: "⛈ Violent Rain Showers",
    95: "⛈ Thunderstorm"
};

async function loadWeather() {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`;
        const res = await fetch(url);
        const data = await res.json();

        const cw = data.current_weather;
        const humidity = (data.hourly && data.hourly.relativehumidity_2m && cw && data.hourly.time)
            ? (() => {
                  const idx = data.hourly.time.indexOf(cw.time);
                  return idx >= 0 ? data.hourly.relativehumidity_2m[idx] : null;
              })()
            : null;

        const locEl = document.getElementById("location");
        const tempEl = document.getElementById("temperature");
        const weatherEl = document.getElementById("weather");
        const windEl = document.getElementById("wind");
        const humidityEl = document.getElementById("humidity");
        const lastEl = document.getElementById("lastUpdate");

        if (locEl) locEl.textContent = "📍 Osaka, Tennoji";
        if (tempEl) tempEl.textContent = cw ? `${cw.temperature}°C` : "--°C";
        if (weatherEl) weatherEl.textContent = cw ? (weatherCodes[cw.weathercode] || "Unknown") : "Unknown";
        if (windEl) windEl.textContent = cw ? `${cw.windspeed} km/h` : "-- km/h";
        if (humidityEl) humidityEl.textContent = humidity != null ? `${humidity}%` : "--%";
        if (lastEl) lastEl.textContent = cw ? `Updated: ${new Date().toLocaleTimeString()}` : "Unable to load weather.";
    } catch (err) {
        console.error("Weather load error:", err);
        const lastEl = document.getElementById("lastUpdate");
        if (lastEl) lastEl.textContent = "Unable to load weather.";
    }
}

// Initial weather load + periodic refresh
loadWeather();
setInterval(loadWeather, 60000);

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