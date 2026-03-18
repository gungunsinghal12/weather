const cityForm = document.querySelector("form");
const card = document.querySelector(".card");
const details = document.querySelector(".details");
const time = document.querySelector("img.time");
const icon = document.querySelector(".icon img");

// Update UI
function updateUI(data) {
  const { cityDets, weather } = data;

  // Update details
  details.innerHTML = `
    <h5 class="my-3">${cityDets.EnglishName}</h5>
    <div class="my-3">${weather.WeatherText}</div>
    <div class="display-4 my-4">
        <span>${weather.Temperature.Metric.Value}</span>
        <span>&deg;C</span>
    </div>
  `;

  // Update icon and time images
  const iconSrc = `${weather.WeatherIcon}.svg`;
  icon.setAttribute("src", iconSrc);

  const timeSrc = weather.IsDayTime ? "day.svg" : "night.svg";
  time.setAttribute("src", timeSrc);

  // Show card
  card.classList.remove("d-none");
}

// Get city + weather
async function updateCity(city) {
  const cityDets = await getLocationDetails(city);
  const weather = await getWeather(cityDets.Key);
  return { cityDets, weather };
}

// Event listener
cityForm.addEventListener("submit", e => {
  e.preventDefault();
  const city = cityForm.city.value.trim();
  cityForm.reset();

  updateCity(city)
    .then(data => updateUI(data))
    .catch(err => console.error("Error fetching weather:", err));
});