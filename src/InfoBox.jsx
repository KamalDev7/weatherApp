import "./InfoBox.css";

export default function infoBox({ info }) {

    return (

        <div className="InfoBox">

            <h1 style={{ color: "red" }}>{info.message}</h1>

            <hr></hr>
            <div>Weather Information of <b>{info.city}</b> city </div>
            <hr></hr>
            <br></br>
            <span className="info">Weather : {info.weather} </span>&nbsp;&nbsp;&nbsp;
            <span className="info">Tempreture : {info.temp} &deg;C</span> &nbsp;&nbsp;&nbsp;
            <span className="info">Humidity : {info.humidity} &deg;C </span>&nbsp;&nbsp;&nbsp;

            <br></br><br></br>

            <span className="info">Min Temp : {info.tempMin}  &deg;C </span>&nbsp;&nbsp;&nbsp;
            <span className="info"> MAx Temp: {info.tempMax} &deg;C </span><br></br><br></br>
            <span className="info">The weather can describe like {info.weather} and feels like : {info.feels_like} &deg;C </span>
        </div>
    );
}