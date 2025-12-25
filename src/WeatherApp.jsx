import SearchBox from "./SearchBox";
import "./WeatherApp.css";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo] = useState({
        message:"",
        city: "Delhi",
        feelslike: 24.84,
        temp: 12,
        tempMin: 22,
        tempMax: 90,
        humidity: 47,
        weather: "haze"
    });


    let updateInfo = (result) =>{
        setWeatherInfo(result);
    }

    return (
        <div id="box">
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo} />

        </div>
    );
}