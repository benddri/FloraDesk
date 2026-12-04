async function chercherCoordonnees(ville) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Erreur serveur. Impossible de rechercher la ville.");
    }

    const data = await response.json();

   const villeTrouvee = data.results?.find(result => result.name.toLowerCase() === ville.toLowerCase());
   if(!villeTrouvee){
    throw new Error("Ville introuvable");
    
   }
   return villeTrouvee;
}
async function recupererMeteo(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;
    const response = await fetch(url)
    if (!response.ok) {
        throw new Error("Erreur serveur. Impossible de récupérer la météo.");

    }
    const data = await response.json()

    return data.current;
}
 function calculerConseilArrosage(temperature, precipitation) {
    if (precipitation >= 1) {
        return "la pluie est présente. Évitez d'arroser pour le moment."
    }
    if (temperature >= 28) {
        return "Il fait chaud. Vérifiez l'humidité du sol et arrosez si nécessaire.";
    }
    return "Vérifiez l'humidité du sol avant d'arroser vos plantes.";
}
export function initialiserMeteo() {
    const cityInput = document.getElementById("city-input");
    const searchWeatherBtn = document.getElementById("search-weather-btn");
    const weatherResult = document.getElementById("weather-result");
    const weatherError = document.getElementById("weather-error");
    const weatherLoading = document.getElementById("weather-loading");
    const weatherCity = document.getElementById("weather-city");
    const weatherTemperature = document.getElementById("weather-temperature");
    const weatherWind = document.getElementById("weather-wind");
    const weatherPrecipitation = document.getElementById("weather-precipitation");
    const wateringAdvice = document.getElementById("watering-advice");
    searchWeatherBtn.addEventListener("click", async () => {
        const ville = cityInput.value.trim();

        weatherError.classList.add("hidden");
        weatherResult.classList.add("hidden");
        weatherLoading.classList.add("hidden")

        if (!ville) {
            weatherError.textContent = "Veuillez entrer une ville"
            weatherError.classList.remove("hidden");
            return;
        }
        if(!ville){
            weatherError.textContent="Veuiller entrer une ville"
            weatherError.classList.remove("hidden");
            return;
        }
        weatherLoading.classList.remove("hidden")
        try {
            const coordonnes = await chercherCoordonnees(ville);
            const meteo = await recupererMeteo(
                coordonnes.latitude,
                coordonnes.longitude
            );
            weatherCity.textContent = coordonnes.name;
            weatherTemperature.textContent = `${meteo.temperature_2m}°C`
            weatherWind.textContent = `${meteo.wind_speed_10m} km/h`;
            weatherPrecipitation.textContent = `${meteo.precipitation} mm`;
            wateringAdvice.textContent = calculerConseilArrosage(meteo.temperature_2m, meteo.precipitation)
            weatherResult.classList.remove("hidden")
            }


         catch (error) {
            if(error instanceof TypeError){
                weatherError.textContent= "Problème de connexion. Vérifiez votre connexion Internet.";
            }else {
                weatherError.textContent = error.message;
            }
            weatherError.classList.remove("hidden")
    

        }finally{
            weatherLoading.classList.add("hidden")
        }
    })




}
