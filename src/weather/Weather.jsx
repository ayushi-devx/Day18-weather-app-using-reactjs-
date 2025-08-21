import axios from "axios";
import { useEffect, useState } from "react";

function Weather(){
    const[city,setcity]=useState("");
    const[weather,setweather]=useState();
   

    async function HandlerWeather(){
       const response=await axios.get(`http://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${'02107c91b7935888552b425f28f1ea72'}`);
       const lat1 = response.data[0].lat;
       const lon1 = response.data[0].lon;
       const d=await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat1}&lon=${lon1}&appid=${`22a5ce87611c2b72f805a79b9b24d2a8`}`)

        //console.log(response.data[0].lon);
    //    setweather(response.data);
    //    setclimate([...weather,climate])
        
        setweather(d.data);
        console.log(d.data)

    }
    

    return(
        <div>
            <div className="main-div">
                <h1>Weather Update</h1>
                <br></br>
              <p>Search here :  <input type="text" placeholder="Enter City"  style={{color:'lightblue', padding:'4px',border:'none'}} value={city}  onChange={(e)=>setcity(e.target.value)} /></p>
              <br></br>
              <button  style={{padding:'3px',color:'white',background:'black',fontWeight:'bold'}}  onClick={HandlerWeather}>Get Weather</button>
               
               
                {
                    weather &&(
                        <div className="weather-div">
                            <br></br>
                            <h2 style={{color:'white'}}>{weather.name}</h2>
                            <br></br>
                             <h2>Temp: {weather.main.temp}</h2>
                             <br></br>
                             <h1>"{weather.weather[0].description}"</h1>
                             <br></br>
                           <img src= {`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="" />
                        </div>
                    )
                }
               
               
              

            </div>
        </div>
    )
}
export default Weather;