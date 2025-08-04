// Updated image paths after renaming
const images = [
  "image/img1.jpg",
  "image/img2.jpg",
  "image/img3.jpg"
];

let currentIndex = 0;

function showImage(index) {
  const img = document.getElementById("carousel-image");
  img.src = images[index];
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

// API Fetch - Delhi weather
async function getWeather() {
  try {
    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=28.6&longitude=77.2&current_weather=true");
    const data = await res.json();
    const weather = data.current_weather;
    document.getElementById("weather").textContent =
      `🌤️ Temperature: ${weather.temperature}°C | Wind: ${weather.windspeed} km/h`;
  } catch (err) {
    document.getElementById("weather").textContent = "⚠️ Failed to fetch weather data.";
  }
}
