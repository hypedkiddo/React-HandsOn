import  { useEffect, useState } from "react";

export default function App() {
  const [name, setName] = useState(""); //City name is stored in this state variable
  const [searchCity, setSearchCity] = useState("");
  const [data, setData] = useState({});

  useEffect(() => {
    async function fetchWeather() {
      if (!searchCity.trim()) return;

      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${searchCity}&count=1&language=en&format=json`,
      );

      const result = await response.json();
      console.log(result);

      setData(result);
    }

    fetchWeather();
  }, [searchCity]);

  return (
    <div>
      <p>
        Welcome to weather Station,Enter the name of the city in Which you want
        to Check the weather
      </p>

      <input
        type="text"
        placeholder="Enter the name of the city in Which you want to Check the weather"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={() => setSearchCity(name)}>Search</button>

      {data.results && data.results.length > 0 && (
        <div>
          <h2>{data.results[0].name}</h2>
          <p>{data.results[0].country}</p>
          <p>{data.results[0].latitude}</p>
          <p>{data.results[0].longitude}</p>
        </div>
      )}
    </div>
  );
}
