async function setBackground(currentCondition) {
    // take the current condition and select a background from the media folder
    const img = document.querySelector("body");

    //rain
    if(currentCondition.includes("rain") || currentCondition.includes("Rain")) {
        img.style.backgroundImage = "url(media/rain.jpg)";
    }

    //snow 
    else if(currentCondition.includes("snow")) {
        img.style.backgroundImage = "url(media/snow.jpg)";
    }
    //any instance of the word cloud
    else if(currentCondition.includes("cloud") || currentCondition.includes("Cloud") || currentCondition.includes("Overcast")) {
        img.style.backgroundImage = "url(media/cloudy.jpg)";
    }
    //sunny default
    else {
    img.style.backgroundImage = "url(media/sunny.jpg)";
    }
    
}
var celciusOrFarenheit = "F";
const formatForm = document.getElementById("format-form");
formatForm.addEventListener("input", (event) => {
    event.preventDefault;
    const formData = new FormData(formatForm);
    if (formData.get("format") === "celcius") {
        celciusOrFarenheit = "C";
    }
    else {
        celciusOrFarenheit = "F";
    }
})

const myForm = document.getElementById("search-form");
        
        myForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const formData = new FormData(myForm);
            const searchValue = formData.get("search-bar");
            console.log(searchValue);
            //get the C/F value and create the fetch request to store in a variable
            let apiRequestString = "";
            if (celciusOrFarenheit === "C") {
                apiRequestString = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + searchValue + "?unitGroup=metric&key=9W6U9YDKUMFEZGVWEXAB6YE5P";
            }
            else {
                apiRequestString = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + searchValue + "?key=9W6U9YDKUMFEZGVWEXAB6YE5P";
            }
            
            sendRequest(apiRequestString);
    })
async function sendRequest(stringToSend) {
    fetch(stringToSend)
        .then(function(response){
            return response.json();
        })
        .then(function(response) {
            console.log(response);
            const temp = document.querySelector(".temp");
            const location = document.querySelector(".location");
            const conditionDiv = document.querySelector(".conditions");
            
            const conditions = response.currentConditions.icon;
            temp.textContent = response.currentConditions.temp + "°";
            location.textContent = "Current conditions for " + response.address.charAt(0).toUpperCase() + response.address.slice(1).toLowerCase();
            conditionDiv.textContent = response.currentConditions.conditions;
            
            setBackground(conditions);
    
})
}