import './styles.css';

const api_key=process.env.WEATHER_API_KEY;

let isMetric = false; // Default to US (Fahrenheit)
let lastWeatherData = null; // Store the last fetched weather data

const toggleButton = document.getElementById('unit-toggle'); // Add this

// Toggle button event listener
toggleButton.addEventListener('click', () => {
    isMetric = !isMetric;
    toggleButton.textContent = isMetric ? '°C' : '°F';
    
    // Re-render weather data with new units if we have data
    if (lastWeatherData) {
        getCurrentTemp(lastWeatherData, isMetric);
        getWind(lastWeatherData, isMetric);
        getMoisture(lastWeatherData, isMetric);
        getSun(lastWeatherData, isMetric);
    }
});

const form=document.getElementById('search-form');
form.addEventListener('submit', async e=>{
    e.preventDefault();
    let loc=document.getElementById('msearch').value;
    // getLoc(loc);
    try{
        let weatherData=await getLoc(loc);
        lastWeatherData=weatherData;
        setTimeBasedBackground(weatherData.datetime);
        getCurrentTemp(weatherData, isMetric);
        getWind(weatherData, isMetric);
        getMoisture(weatherData, isMetric);
        getSun(weatherData, isMetric);
    } catch(error){
        console.log("Error:", error);
    }
})

function buildWeatherURL(loc){
    return `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${loc}?key=${api_key}`
}

async function getLoc(loc) {
    try {
        let url= buildWeatherURL(loc);
        const response=await fetch(url);
        const data=await response.json();
        const current=data.currentConditions;
        return current;
    } catch(error){
        console.log("Error: ", error)
    }
}

function getCurrentTemp(data, isMetric=false){
    const tleft=document.getElementById('temp-card');
    tleft.innerHTML='';
    const currentTemp=document.createElement('div');
    currentTemp.classList.add('currentTemp');
    tleft.appendChild(currentTemp);
    const feelTemp=document.createElement('div');
    feelTemp.classList.add('feelTemp');
    tleft.appendChild(feelTemp);
    const condition=document.createElement('div');
    condition.classList.add('condition');
    tleft.appendChild(condition);
    let temp, feelslike, unit;
    if(isMetric){
        temp=Math.round((data.temp-32)*5/9);
        feelslike=Math.round((data.feelslike-32)*5/9);
        unit='°C';
    } else{
        temp=Math.round(data.temp);
        feelslike=Math.round(data.feelslike);
        unit='°F';
    }
    const tempDiff = Math.abs(temp - feelslike);
    currentTemp.textContent=`Current Temperature: ${temp}${unit}`;
    feelTemp.textContent=`Feels like: ${feelslike}${unit}`;
    if(temp>feelslike){
        condition.textContent=`Feels cooler(-${tempDiff}${unit})`;
    }else if(feelslike>temp){
        condition.textContent=`Feels warmer(+${tempDiff}${unit})`;
    }else{
        condition.textContent="Feels exactly right";
    }
}

function getWind(data, isMetric=false){
    const tright=document.getElementById('wind-card');
    tright.innerHTML='';
    const winds=document.createElement('div');
    winds.classList.add('winds');
    tright.appendChild(winds);
    const gust=document.createElement('div');
    gust.classList.add('gust');
    tright.appendChild(gust);
    const pressures=document.createElement('div');
    pressures.classList.add('pressures');
    tright.appendChild(pressures);
    let windspeed, gustspeed, speedUnit;
    if (isMetric) {
        windspeed = Math.round(data.windspeed * 1.609); // mph to km/h
        gustspeed = data.windgust ? Math.round(data.windgust * 1.609) : null;
        speedUnit = 'km/h';
    } else {
        windspeed = Math.round(data.windspeed);
        gustspeed = data.windgust ? Math.round(data.windgust) : null;
        speedUnit = 'mph';
    }
    
    winds.textContent = `Wind Speed: ${windspeed} ${speedUnit}`;
    if (gustspeed === null) {
        gust.textContent = "No gusts";
    } else {
        gust.textContent = `Gusts: ${gustspeed} ${speedUnit}`;
    }
}

function getMoisture(data, isMetric=false){
    const bleft=document.getElementById('conditions-card');
    bleft.innerHTML='';
    const humid=document.createElement('div');
    humid.classList.add('humid');
    bleft.appendChild(humid);
    const dewpoint=document.createElement('div');
    dewpoint.classList.add('dewpoint');
    bleft.appendChild(dewpoint);
    const cover=document.createElement('div');
    cover.classList.add('cover');
    bleft.appendChild(cover);
    let dp, unit;
    if (isMetric) {
        dp = Math.round((data.dew - 32) * 5/9);
        unit = '°C';
    } else {
        dp = Math.round(data.dew);
        unit = '°F';
    }
    humid.textContent = `Humidity: ${Math.round(data.humidity)}%`;
    dewpoint.textContent = `Dew Point: ${dp}${unit}`;
    cover.textContent = `Cloud Cover: ${Math.round(data.cloudcover)}%`;
}

function getSun(data, isMetric=false){
    const bright=document.getElementById('details-card');
    bright.innerHTML='';
    const uv=document.createElement('div');
    uv.classList.add('uv');
    bright.appendChild(uv);
    const vis=document.createElement('div');
    vis.classList.add('vis');
    bright.appendChild(vis);
    uv.textContent=`UV Index: ${data.uvindex}`;
    vis.textContent=`Visibility: ${data.visibility}mi`;
}

function setTimeBasedBackground(timeString) {
    // Extract hour from "15:49:12" format
    const hour = parseInt(timeString.split(':')[0]);
    const body = document.body;
    
    if (hour >= 5 && hour < 8) {
        // Early Morning (5-8 AM) - Sunrise colors
        body.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)';
        console.log("Early Morning theme applied");
    } else if (hour >= 8 && hour < 12) {
        // Morning (8-12 PM) - Bright morning
        body.style.background = 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)';
        console.log("Morning theme applied");
    } else if (hour >= 12 && hour < 17) {
        // Afternoon (12-5 PM) - Clear day
        body.style.background = 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)';
        console.log("Afternoon theme applied");
    } else if (hour >= 17 && hour < 19) {
        // Evening (5-7 PM) - Sunset
        body.style.background = 'linear-gradient(135deg, #fd79a8 0%, #fdcb6e 50%, #e17055 100%)';
        console.log("Evening theme applied");
    } else if (hour >= 19 && hour < 22) {
        // Dusk (7-10 PM) - Twilight
        body.style.background = 'linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)';
        console.log("Dusk theme applied");
    } else {
        // Night (10 PM - 5 AM) - Dark night
        body.style.background = 'linear-gradient(135deg, #2d3436 0%, #636e72 100%)';
        console.log("Night theme applied");
    }
}

// {
//     "datetime": "15:49:12",
//     "datetimeEpoch": 1755944352,
//     "temp": 86.3,
//     "feelslike": 106.7,
//     "humidity": 90.2,
//     "dew": 83.1,
//     "precip": null,
//     "precipprob": 0,
//     "snow": 0,
//     "snowdepth": 0,
//     "preciptype": null,
//     "windgust": 20.8,
//     "windspeed": 9.2,
//     "winddir": 90,
//     "pressure": 999,
//     "visibility": 0.6,
//     "cloudcover": 100,
//     "solarradiation": 392,
//     "solarenergy": 1.4,
//     "uvindex": 4,
//     "conditions": "Overcast",
//     "icon": "fog",
//     "stations": [
//         "VIDP",
//         "AV559"
//     ],
//     "source": "obs",
//     "sunrise": "05:54:35",
//     "sunriseEpoch": 1755908675,
//     "sunset": "18:52:33",
//     "sunsetEpoch": 1755955353,
//     "moonphase": 0
// }

// 💨 Wind: 9.2 mph (E)
// 🎯 Gusts: 20.8 mph  
// 📊 Pressure: 999mb

// 💧 Humidity: 90.2%
// 🌊 Dew Point: 83.1°F
// ☁️ Cloud Cover: 100%

// ☀️ UV Index: 4
// 👁️ Visibility: 0.6 mi
// 🌞 Solar: 392 W/m²
