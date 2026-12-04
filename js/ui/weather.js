let currentWeatherHolder = document.getElementById("current-weather-holder");
let weekWeatherHolder = document.getElementById("week-holder")

export function weatherDataRendering(weather, city){

    currentWeatherHolder.innerHTML = "";

    const condition = getWeatherCondition(weather.current.weather_code);
    const message = getWeatherMessage(weather.current.temperature_2m);

    currentWeatherHolder.innerHTML = `
        <h2 class="text-3xl font-extrabold text-charcoal-900 tracking-tight">${city}</h2>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <!-- Left: Big Temp & Condition (5 cols) -->
          <div class="lg:col-span-5 flex items-center gap-5">
            <div class="w-20 h-20 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-2xs flex-shrink-0">
              <!-- Partly Cloudy Icon -->
              <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 2v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="M20 12h2" />
                <path d="m19.07 4.93-1.41 1.41" />
                <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
                <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
              </svg>
            </div>
            <div>
              <div class="text-5xl font-extrabold text-charcoal-900 tracking-tight" id="weather-temp">${weather.current.temperature_2m}°C</div>
              <p class="text-base font-semibold text-charcoal-700 mt-1" id="weather-condition">${condition}</p>
              <p class="text-xs text-charcoal-500 mt-0.5">Feels like ${weather.current.apparent_temperature}°C &bull; Day high ${weather.daily.temperature_2m_max[0]}°C &bull; Night low ${weather.daily.temperature_2m_min[0]}°C</p>
            </div>
          </div>

          <!-- Right: Telemetry Grid (7 cols) -->
          <div class="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <!-- Metric 1: Wind Speed -->
            <div class="p-4 rounded-xl bg-charcoal-50 border border-charcoal-200/70">
              <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
                  <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
                  <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
                </svg>
              </div>
              <span class="block text-[11px] text-charcoal-500 font-medium">Wind Speed</span>
              <span class="text-base font-bold text-charcoal-900" id="weather-wind">${weather.current.wind_speed_10m} km/h</span>
              <span class="block text-[10px] text-forest-700 mt-0.5">Gentle Breeze</span>
            </div>

            <!-- Metric 2: Precipitation -->
            <div class="p-4 rounded-xl bg-charcoal-50 border border-charcoal-200/70">
              <div class="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
                </svg>
              </div>
              <span class="block text-[11px] text-charcoal-500 font-medium">Precipitation</span>
              <span class="text-base font-bold text-charcoal-900" id="weather-precip">${weather.current.precipitation} mm</span>
              <span class="block text-[10px] text-charcoal-500 mt-0.5">0% probability</span>
            </div>

            <!-- Metric 3: Relative Humidity -->
            <div class="p-4 rounded-xl bg-charcoal-50 border border-charcoal-200/70">
              <div class="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
                  <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
                </svg>
              </div>
              <span class="block text-[11px] text-charcoal-500 font-medium">Air Humidity</span>
              <span class="text-base font-bold text-charcoal-900">${weather.current.relative_humidity_2m}%</span>
              <span class="block text-[10px] text-forest-700 mt-0.5">Optimal Range</span>
            </div>

            <!-- Metric 4: UV Index -->
            <div class="p-4 rounded-xl bg-charcoal-50 border border-charcoal-200/70">
              <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              </div>
              <span class="block text-[11px] text-charcoal-500 font-medium">UV Index</span>
              <span class="text-base font-bold text-charcoal-900">${weather.current.uv_index} (Mod)</span>
              <span class="block text-[10px] text-amber-600 mt-0.5">Partial Shade</span>
            </div>
          </div>

        </div>

        <!-- Agronomic Advice Banner -->
        <div class="mt-6 p-4 rounded-xl bg-forest-50 border border-forest-100 flex items-start gap-3.5">
          <div class="w-7 h-7 rounded-lg bg-forest-800 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-forest-800">Agronomic Condition & Advice</h4>
            <p class="text-xs text-charcoal-700 mt-1 leading-relaxed">
              "${message}"
            </p>
          </div>
        </div>

    `
  weekWeatherHolder.innerHTML = "";

  for (let i = 0; i < 7; i++) {

    const date = new Date(weather.daily.time[i]);

    let dayName = date.toLocaleDateString("en-US", {
        weekday: "short"
    });

    if (i === 0) {
        dayName = "Today";
    }


weekWeatherHolder.innerHTML = "";

for (let i = 0; i < 7; i++) {

    const date = new Date(weather.daily.time[i]);

    let dayName = date.toLocaleDateString("en-US", {
        weekday: "short"
    });

    let cardStyle = "";
    let dayStyle = "";
    let iconStyle = "";
    let conditionStyle = "";


    if (i === 0) {
        dayName = "Today";

        cardStyle = "bg-forest-50/70 border-2 border-forest-800 shadow-xs";
        dayStyle = "font-bold text-forest-800";
        iconStyle = "bg-white text-amber-500";
        conditionStyle = "font-semibold text-charcoal-600";
    } 
    

    else {
        cardStyle = "bg-white border border-charcoal-200 shadow-xs hover:border-forest-700 transition-colors";
        dayStyle = "font-semibold text-charcoal-600";
        iconStyle = "bg-amber-50 text-amber-500";
        conditionStyle = "font-medium text-charcoal-500";
    }

    weekWeatherHolder.innerHTML += `
        <div class="p-4 rounded-2xl ${cardStyle} text-center flex flex-col justify-between space-y-3">

            <span class="text-xs uppercase ${dayStyle}">
                ${dayName}
            </span>

            <div class="mx-auto w-10 h-10 rounded-xl ${iconStyle} flex items-center justify-center shadow-2xs">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2" />
                    <path d="M12 20v2" />
                    <path d="m4.93 4.93 1.41 1.41" />
                    <path d="m17.66 17.66 1.41 1.41" />
                    <path d="M2 12h2" />
                    <path d="M20 12h2" />
                    <path d="m6.34 17.66-1.41 1.41" />
                    <path d="m19.07 4.93-1.41 1.41" />
                </svg>
            </div>

            <div>
                <span class="block text-lg font-bold text-charcoal-900">
                    ${weather.daily.temperature_2m_max[i]}°C
                </span>

                <span class="block text-[11px] text-charcoal-500">
                    ${weather.daily.temperature_2m_min[i]}°C low
                </span>
            </div>

            <span class="text-[10px] ${conditionStyle}">
                Weather forecast
            </span>

        </div>
    `;
  }
  }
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