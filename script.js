const input = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const output = document.querySelector("#output");

let forecasts = JSON.parse(localStorage.getItem("forecasts")) || [];

const saveData = () => {
    localStorage.setItem("forecasts" , JSON.stringify(forecasts));
}

function renderForecasts(){
    output.innerHTML="";

    forecasts.forEach((forecast,index) => {
        output.innerHTML += `
        <div class="weather-card">
        <h3>${forecast.city}, ${forecast.country}</h3>
        <p>Temperature: ${forecast.temperature}°C</p>
        <p>Humidity: ${forecast.humidity}</p>
        <p>Condition: ${forecast.condition}</p>

        <button onClick="deleteForecast(${index})"> 
        <i class="fa fa-trash" aria-hidden="true"></i>
        </button>
        </div>
`;
    });
}

renderForecasts();

searchBtn.addEventListener("click", () => {
  const city = input.value.trim();
  console.log(city);

  if (!city) {
    output.innerHTML = "<p> Pls Enter the City Name </p>";
    return;
  }

  fetchweather(city);
});

input.addEventListener("keydown" , (e) => {
  if(e.key === "Enter"){
    searchBtn.click();
  };
});

async function fetchweather(city) {
  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=e26e788df55d4f67a1255100262006&q=${city}`,
    );
    const data = await res.json();

   const weatherInfo = {
    city:  data.location.name ,
    country:  data.location.country ,
    temperature:data.current.temp_c,
    humidity: data.current.humidity,
    condition:data.current.condition.text
  };

  const cityExists = forecasts.some((forecast) => {
  return forecast.city.toLowerCase() === weatherInfo.city.toLowerCase();
});

if (cityExists) {
  output.innerHTML = "<p>City Already Exists</p>";
  input.value = "";
  return;
}

forecasts.push(weatherInfo);
saveData();
renderForecasts();
input.value = "";

  forecasts.push(weatherInfo);
  saveData();

 renderForecasts();

 input.value="";

  } catch (error) {
    console.log(error);
  }

}

function deleteForecast(index){
  forecasts.splice(index,1);
  saveData();
  renderForecasts();
}


