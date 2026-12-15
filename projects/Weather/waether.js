let city = document.getElementById("city-input")
let city_data
let fro = document.getElementById("search-form")

fro.addEventListener('submit',(e)=>{
    e.preventDefault()
    city_data = city.value
    console.log(city_data)
    if(city_data){
        result(city_data)
    }
})

let weather_value = document.getElementById("temperature")

async function result(city_) {
    const res = await fetch(`https://wttr.in/${city_}?format=j1`);
  const data = await res.json();
  
  const current = data.current_condition[0];
  console.log(`${city_}: ${current.temp_C}°C, ${current.weatherDesc[0].value}`);
  weather_value.textContent = current.temp_C
}