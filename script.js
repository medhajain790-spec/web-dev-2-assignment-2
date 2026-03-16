const apiKey = "990062e716192f2a193ceaf0280ae582";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityText = document.getElementById("city");
const tempText = document.getElementById("temp");
const conditionText = document.getElementById("condition");
const humidityText = document.getElementById("humidity");
const windText = document.getElementById("wind");

const errorText = document.getElementById("error");

const historyDiv = document.getElementById("history");
const consoleLogs = document.getElementById("consoleLogs");

function log(msg){
console.log(msg);
consoleLogs.textContent += msg + "\n";
}

searchBtn.addEventListener("click", () => {

const city = cityInput.value.trim();

if(city === ""){
errorText.textContent="Enter a city name";
return;
}

fetchWeather(city);

});


async function fetchWeather(city){

log("SYNC Start");
log("ASYNC Start fetching");

try{

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

if(!response.ok){
throw new Error("City not found");
}

const data = await response.json();

displayWeather(data);

saveHistory(city);

log("ASYNC Data received");

}
catch(err){

errorText.textContent = err.message;
log("ERROR " + err.message);

}

log("SYNC End");

}


function displayWeather(data){

cityText.textContent = "City: " + data.name;
tempText.textContent = "Temp: " + data.main.temp + "°C";
conditionText.textContent = "Weather: " + data.weather[0].main;
humidityText.textContent = "Humidity: " + data.main.humidity + "%";
windText.textContent = "Wind: " + data.wind.speed + " m/s";

errorText.textContent="";
}


function saveHistory(city){

let history = JSON.parse(localStorage.getItem("cities")) || [];

if(!history.includes(city)){
history.push(city);
localStorage.setItem("cities", JSON.stringify(history));
}

showHistory();

}


function showHistory(){

historyDiv.innerHTML="";

let history = JSON.parse(localStorage.getItem("cities")) || [];

history.forEach(city => {

let btn = document.createElement("button");

btn.textContent = city;
btn.className = "history-btn";

btn.onclick = () => fetchWeather(city);

historyDiv.appendChild(btn);

});

}


window.onload = () => {

showHistory();

log("Page Loaded");

};
