import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [WeatherInfo, setWeatherInfo] = useState({
    city: "Bengaluru",
    feelsLike: 30.31,
    humidity: 52,
    temp: 29.29,
    tempMax: 31.03,
    tempMin: 26.94,
    weather: "overcast clouds",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div className="text-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Weather App by Aditi
      </h2>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={WeatherInfo} />
    </div>
  );
}
