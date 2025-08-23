import './styles.css';

const api_key=process.env.WEATHER_API_KEY;

const content=document.getElementById('content');

const form=document.getElementById('search-form');
form.addEventListener('submit', async e=>{
    e.preventDefault();
    let loc=document.getElementById('msearch').value;
    // getLoc(loc);
    try{
        let weatherData=await getLoc(loc);
        getCurrentTemp(weatherData);
        getWind(weatherData);
        getMoisture(weatherData);
        getSun(weatherData);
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

function getCurrentTemp(data){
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
    const roundedTemp = Math.round(data.temp);
    const roundedFeels = Math.round(data.feelslike);
    const tempDiff = Math.abs(roundedTemp - roundedFeels);
    currentTemp.textContent=`Current Temperature: ${roundedTemp}`;
    feelTemp.textContent=`Feels like: ${roundedFeels}`;
    if(roundedTemp>roundedFeels){
        condition.textContent=`Feels cooler(-${tempDiff})`;
    }else if(roundedFeels>roundedTemp){
        condition.textContent=`Feels warmer(+${tempDiff})`;
    }else{
        condition.textContent="Feels exactly right";
    }
}

function getWind(data){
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
    const wind=data.windspeed;
    const gustspeed=data.windgust;
    const press=data.pressure;
    winds.textContent=`Wind Speed: ${wind}`;
    if(gustspeed===null){
        gust.textContent="No gusts";
    } else{
        gust.textContent=`Gusts: ${gustspeed}`;
    }
    pressures.textContent=`Pressure: ${press}mb`;
}

function getMoisture(data){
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
    const hum=data.humidity;
    const dew=Math.round(data.dew);
    humid.textContent=`Humidity: ${hum}%`;
    dewpoint.textContent=`Dew Point: ${dew}`;
    cover.textContent=`Cloud Cover: ${data.cloudcover}%`;
}

function getSun(data){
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
