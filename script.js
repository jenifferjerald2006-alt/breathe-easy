async function getAirQuality() {

    const city = document.getElementById("city").value.trim();

    const status = document.getElementById("status");

    if (city === "") {
        status.innerText = "Please enter a city name!";
        return;
    }

    status.innerText = "Loading data...";

    try {

        // Find city location

        const geoURL =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];

        // Get air quality data

        const airURL =
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${location.latitude}&longitude=${location.longitude}&current=us_aqi,pm2_5,pm10,ozone`;

        const airResponse = await fetch(airURL);
        const airData = await airResponse.json();

        const data = airData.current;

        if (!data) {
            throw new Error("Air quality data unavailable.");
        }

        const aqi = data.us_aqi;

        document.getElementById("aqi").innerText =
            aqi ?? "N/A";

        document.getElementById("pm25").innerText =
            data.pm2_5 ?? "N/A";

        document.getElementById("pm10").innerText =
            data.pm10 ?? "N/A";

        document.getElementById("ozone").innerText =
            data.ozone ?? "N/A";

        let quality;
        let advice;

        if (aqi == null) {
            quality = "Unavailable";
            advice = "Check local air quality information.";
        }
        else if (aqi <= 50) {
            quality = "Good 🟢";
            advice = "Air quality is good. Enjoy outdoor activities.";
        }
        else if (aqi <= 100) {
            quality = "Moderate 🟡";
            advice = "Sensitive people should take precautions.";
        }
        else if (aqi <= 150) {
            quality = "Unhealthy for Sensitive Groups 🟠";
            advice = "Sensitive groups should reduce prolonged outdoor activity.";
        }
        else if (aqi <= 200) {
            quality = "Unhealthy 🔴";
            advice = "Reduce prolonged outdoor activities.";
        }
        else {
            quality = "Very Unhealthy / Hazardous 🟣";
            advice = "Avoid outdoor exertion and follow local health guidance.";
        }

        document.getElementById("quality").innerText = quality;

        document.getElementById("advice").innerText = advice;

        status.innerText = "Location: " + location.name;

    }
    catch (error) {

        status.innerText = error.message;

    }
}
