import './styles.css';

const api_key=process.env.WEATHER_API_KEY;

const form=document.getElementById('search-form');
form.addEventListener('submit', async e=>{
    e.preventDefault();
    let loc=document.getElementById('msearch').value;
    // getLoc(loc);
    try{
        let weatherData=await getLoc(loc);
        getCurrentTemp(weatherData);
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
    console.log(data.temp);
    // return data.temp;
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