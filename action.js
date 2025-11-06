let api_key = "api_key"

let temp_label = document.getElementById("temp_per_C")
let Country = document.getElementById("Country_name")
let timezone_label = document.getElementById("Time_zone")
let City = document.getElementById("City_name")
let Location_of_City = document.getElementById("Location_Label")
let sub_btn = document.getElementById("sub_btn")
let image_icon = document.getElementById("Weather_icon_img")
//Attributes for the container
let weather_description
let city_name_from_api
let timezone
let temp_min , temp_max

let img_list = ["/Project_Example/Icons/Sunny_icon.png","/Project_Example/Icons/Cloudy_icon.png","/Project_Example/Icons/heavy-rain.png","/Project_Example/Icons/Cloudy_with_possible_of_raining.png"]

sub_btn.addEventListener('click', () =>{
    let City_name = City.value
    getWeather()
})

async function getWeather(){
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${City_name.value}&appid=${api_key}`
    try{
        const response = await fetch(url)
        
        if(!response.ok){
            console.log("We have a problem the status is: " + response.status)
        }
        
        const data = await response.json()
        
        weather_description = data.weather[0].description
        console.log(weather_description)

        switch(weather_description){
            case "clear sky":
                image_icon.src = img_list[0]
                console.log("we have a clear sky")
                break
            case "overcast clouds":
                image_icon.src = img_list[2]
                console.log("we have a chance of rainng")
                break
            case "broken clouds":
                image_icon.src = img_list[3]
                console.log("We have some clouds")
                break
            default:
                console.log("No info founded")
        }
        
        timezone = data.timezone
        temp_min = data.main.temp_min
        temp_max = data.main.temp_max
        
        Location_of_City.textContent = "Location: " + City_name.value
        temp_label.textContent ="Min: " +temp_min + " Max: " + temp_max
        Country.textContent = "Country: "+ data.sys.country
        timezone_label.textContent = "Country's Timezone: "+timezone
        
    }catch(error){
        console.error(error)
    }
}
