export async function getCityCoordinates(city) {
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=5&language=en`);

        if(!response.ok){
            throw new Error("HTTP Error " + response.status);
        }

        const data = await response.json();

        return {latitude: data.results[0].latitude, longitude: data.results[0].longitude};


    }catch(error){
        console.error("couldn't fetch city : " + error)
    }
}


export async function getCityWeather(city) {
    try{
        const coordinates = await getCityCoordinates(city);

        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=precipitation_probability,soil_moisture_0_to_1cm&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset,uv_index_max,et0_fao_evapotranspiration&timezone=auto`);

        if(!response.ok){
            throw new Error("HTTP Error " + response.status);
        }

        const data = await response.json();

        return data;


    }catch(error){
        console.error("couldn't fetch city : " + error)
    }
}