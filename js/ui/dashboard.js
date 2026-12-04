let alertItemsContainer = document.querySelector(".alert-items-container");

export async function alertItemsLoading(plants) {
    if (!alertItemsContainer) return;

    alertItemsContainer.innerHTML = "";

    plants.forEach(plant => {
        alertItemsContainer.innerHTML += `
            <div
              class="flex items-center justify-between p-3.5 rounded-xl bg-charcoal-50/70 border border-charcoal-200/60 hover:bg-white hover:border-charcoal-300 transition-colors">
              <div class="flex items-center gap-3">
                <img src="${plant.image}"
                  alt="Lavender" class="w-12 h-12 rounded-xl object-cover">
                <div>
                  <h4 class="text-sm font-bold text-charcoal-900">${plant.name}</h4>
                  <p class="text-xs text-charcoal-500 italic">${plant.scientificName} &bull; ${plant.category}</p>
                </div>
              </div>
              <div class="text-right">
                <span
                  class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-critical-100 text-critical-700 border border-critical-200">
                  ${plant.quantity} units left
                </span>
                <span class="block text-xs font-semibold text-charcoal-700 mt-1">${plant.price} DH</span>
              </div>
            </div>
        `
    });
}

export function weatherDataPosting(weather){

  const condition = getWeatherCondition(weather.current.weather_code);
  
  const message = getWeatherMessage(weather.current.temperature_2m);

  document.getElementById("temp").textContent = `${weather.current.temperature_2m}°C`;

  document.getElementById("condition").textContent = condition;

  document.getElementById("wind").textContent = `${weather.current.wind_speed_10m} km/h`;

  document.getElementById("rain").textContent = `${weather.current.precipitation} mm`;

  document.getElementById("message").textContent = message;

}



function getWeatherMessage(temperature) {

    if (temperature >= 30) {
        return "Hot weather. Protect your plants from strong sunlight.";
    }

    if (temperature <= 10) {
        return "Cold weather. Protect sensitive plants from low temperatures.";
    }

    return "Good weather. Conditions are suitable for outdoor plants.";
}



function getWeatherCondition(code) {

    if (code === 0) return "Clear Sky";

    if (code === 1) return "Mainly Clear";

    if (code === 2) return "Partly Cloudy";

    if (code === 3) return "Cloudy";

    if (code === 45 || code === 48) return "Foggy";

    if (code >= 51 && code <= 67) return "Rainy";

    if (code >= 71 && code <= 77) return "Snowy";

    if (code >= 80 && code <= 82) return "Rain Showers";

    if (code >= 95 && code <= 99) return "Thunderstorm";

    return "Unknown";
}