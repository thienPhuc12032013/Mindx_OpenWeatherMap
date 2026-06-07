const API_KEY =
"c2df112c5694e146750e56ab3bce6c70";

const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

let map = L.map("map").setView([16.047,108.206],6);

L.tileLayer(
"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
{
attribution:"OpenStreetMap"
}
).addTo(map);

let marker;

searchBtn.addEventListener(
"click",
searchWeather
);

cityInput.addEventListener(
"keydown",
e=>{
if(e.key==="Enter"){
searchWeather();
}
}
);

async function searchWeather(){

const city =
cityInput.value.trim();

if(!city) return;

try{

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=vi`
);

const data =
await response.json();

document.getElementById("cityName")
.textContent =
`${data.name}, ${data.sys.country}`;

document.getElementById("temp")
.textContent =
Math.round(data.main.temp)+"°C";

document.getElementById("desc")
.textContent =
data.weather[0].description;

document.getElementById("feelsLike")
.textContent =
Math.round(data.main.feels_like)+"°C";

document.getElementById("humidity")
.textContent =
data.main.humidity+"%";

document.getElementById("wind")
.textContent =
data.wind.speed+" m/s";

document.getElementById("pressure")
.textContent =
data.main.pressure+" hPa";

document.getElementById("visibility")
.textContent =
(data.visibility/1000)+" km";

const lat =
data.coord.lat;

const lon =
data.coord.lon;

map.setView([lat,lon],10);

if(marker){
map.removeLayer(marker);
}

marker =
L.marker([lat,lon])
.addTo(map)
.bindPopup(data.name)
.openPopup();

}
catch(error){

alert(
"Không tìm thấy thành phố"
);

console.log(error);

}
}