
const submit = document.querySelector(".submit")
const weather = document.querySelector(".weather")
submit.addEventListener("click", () => {
const textinput = document.querySelector(".text-input").value
console.log(textinput)
  const apikey = "09c2ad8d24beada7ecb778571f197e1f"
  const apidoc = `https://api.openweathermap.org/data/2.5/weather?q=${textinput}&appid=${apikey}`
  fetch(apidoc)
    .then((response) => { if (!response.ok) { throw new Error("city not found") }
    return response.json() }
  )
  .then(data=>{
    console.log(data)
    const weatherinfo = ` <p class="p1" >${data.name}</p>
    <div class="cloud">
    <img src="cloud.png" alt="">
    <p class="p">${data.main.temp}</p>
    <p class="p1">${data.weather[0].description}</p>
</div>
<div class="wind-hum">
    <div class="wind"><img src="wind.jpg" alt=""><p class="p">${data.wind.speed}km/h</p></div>
    <div class="hum"><img src="humidity.jpg" alt="">
    <p class="p">${data.main.humidity}%</p></div>
</div>`;
      weather.innerHTML = weatherinfo
    
  })
    .catch((error)=>{
      weather.innerHTML= `<p>${error.message}</p>`
      console.error(error)
    })

    
})








