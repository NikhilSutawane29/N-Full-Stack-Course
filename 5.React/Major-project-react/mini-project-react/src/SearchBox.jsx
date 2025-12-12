import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"; 
import React, { useState } from 'react';


export default function SearchBox({ updateWeatherInfo }) {
    let [city, setCity] = useState("");

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "792f62242b769a1a1cf37886542f9af8";


    let getWeatherData = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            
            // Check if the API returned an error
            if (jsonResponse.cod !== 200) {
                console.error("API Error:", jsonResponse.message);
                return null;
            }
            
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                temp_min: jsonResponse.main.temp_min,
                temp_max: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                wind: jsonResponse.wind.speed,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            };
            console.log(result);
            return result; // Return the result instead of calling updateWeatherInfo directly
        } catch (error) {
            console.error("Error fetching weather data:", error);
            return null;
        }
    };





    let handleChange = (event) => {
        setCity(event.target.value);
        console.log("City:", event.target.value);
    }

    let handleSubmit = async (event) => {
        event.preventDefault();
        console.log(city);
        setCity(""); 
        let newInfo = await getWeatherData();
        if (newInfo) {
            updateWeatherInfo(newInfo);
        }
    } 





    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
                <TextField id="outlined-basic" label="City Name" variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />
                <br />
                <br />
            <Button onClick={handleSubmit} variant="contained" color="primary">
                Search
            </Button>
            </form>
        </div>
    );
}
