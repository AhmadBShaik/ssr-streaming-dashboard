import { headers } from "next/headers";
import React from "react";

interface WeatherData {
  id: string;
  location: string;
  temperature: string;
  feelsLike: string;
  condition: string;
  humidity: string;
  windSpeed: string;
  icon: string;
  lastUpdated: string;
}
const getWeather = async () => {
  const hdrs = await headers();
  const host = hdrs.get("host");
  const protocol =
    process.env.NODE_ENV === "development" || host === "localhost:3000"
      ? "http"
      : "https";

  const res = await fetch(`${protocol}://${host}/api/weather`);
  return res.json();
};

export const Weather = async () => {
  const weather = (await getWeather()) as WeatherData;
  return (
    <div className="mt-4 md:mt-10 md:col-span-2 px-2 py-4">
      <div>Temperature {weather.temperature}</div>
      <div>Location {weather.location}</div>
    </div>
  );
};
