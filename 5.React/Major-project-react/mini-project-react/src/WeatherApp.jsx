
import Search from "./SearchBox";
import InfoBox from "./InfoBox";
import React, { useState } from "react";


export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo] = useState({
        city: "Mumbai",
        feelsLike: 24.25,
        temp: 28.5,
        temp_min: 22.0,
        temp_max: 30.0,
        humidity: 60, 
        weather: "Cloudy",
    });



    
    // This function can be used to update and see all data in the InfoBox when we search for a new city
    // It will be passed down to the Search component as a prop
    let updateWeatherInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }





    return (
        <div style={{ textAlign: "center" }}>
            <h2>Weather App by Nik</h2>
            <Search updateWeatherInfo={updateWeatherInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    )
}
