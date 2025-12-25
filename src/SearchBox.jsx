import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "5b482b454025c453de1b7f590328135b";

    let getWeatherInfo = async () => {

        try {

            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let jsonRespnse = await response.json();

            let result = {
                city: city,
                temp: jsonRespnse.main.temp,
                tempMax: jsonRespnse.main.temp_max,
                tempMin: jsonRespnse.main.temp_min,
                humidity: jsonRespnse.main.humidity,
                feels_like: jsonRespnse.main.feels_like,
                weather: jsonRespnse.weather[0].description,

            }

            console.log(result);
            updateInfo(result);
        }
        catch (err) {
            setError(true);

        }
    }


    let handelChange = (event) => {
        setCity(event.target.value);
    }

    let handelSubmit = (event) => {

        console.log("City :", city);
        event.preventDefault();
        setCity("");
        getWeatherInfo();

    }

    return (
        <div>
            <h3>Search for Weather</h3>

            <form onSubmit={handelSubmit}>

                <TextField id="city" label="City Name" onChange={handelChange} value={city} variant="outlined" required />

                <br></br>
                <br></br>
                <Button
                    type='submit'
                    size="small"
                    variant="contained"
                >
                    Fetch data
                </Button>
            </form>

            {error && <p style={{ color: "red" }}>No such place exist !</p>}

        </div>
    );
}