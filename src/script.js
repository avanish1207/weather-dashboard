import './styles.css';

const api_key=process.env.WEATHER_API_KEY;

const form=document.getElementById('search-form');
form.addEventListener('submit', e=>{
    e.preventDefault();
    let loc=document.getElementById('msearch').value;
    getCoord(loc);
})

function buildWeatherURL(loc){
    return `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${loc}?key=${api_key}`
}

async function getCoord(loc) {
    try {
        let url= buildWeatherURL(loc);
        const response=await fetch(url);
        const data=await response.json();
        // console.log(`(${data.latitude}, ${data.longitude})`);
        console.log(data);
    } catch(error){
        console.log("Error: ", error)
    }
}