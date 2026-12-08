
import { useState } from 'react';
import './App.css'
import { useEffect } from 'react';

export default function App() {
  
  const zipInput = '08701'
  const [weather, setWeather] = useState(null);
 



  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?zip=${zipInput}&appid=4befb8344a26a19bdb5602ec29330a9e&units=imperial`);
        const weatherData = await response.json();

        if (!response.ok) {
          throw new Error(`${response.status} - ${response.statusText} - ${weatherData.message}`);
        }

        setWeather(weatherData);
      } catch (e) {
        console.error('oops', e);
      }
    })();
  }, []);


  
  if (!weather) {
    return <div>No weather available yet</div>
  }
  console.log('weather',weather);
  
  return (
    <>
        <div>The Weather in {zipInput} is 
          {/* <span id='location'> </span>
        </div>
        <img id="icon" />
      <div><span id="description">{weather}</span></div>
        <div><span id="temperature"></span></div>
       <div><span id="temperatureInCelcius"></span></div> */}
        </div>
      
  
    </>
  )
}

