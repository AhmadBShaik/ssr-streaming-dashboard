import { clsx } from "clsx";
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

const getWeather = async (): Promise<WeatherData | { error: any } | null> => {
  const hdrs = await headers();
  const host = hdrs.get("host");
  const protocol =
    process.env.NODE_ENV === "development" || host === "localhost:3000"
      ? "http"
      : "https";

  try {
    const res = await fetch(`${protocol}://${host}/api/weather`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return { error: res.status };
    }

    const contentType = res.headers.get("content-type");
    if (!contentType?.includes("application/json")) {
      return { error: "invalid-json" };
    }

    return await res.json();
  } catch (e) {
    console.error("Weather fetch error:", e);
    return { error: "fetch-failed" };
  }
};

export const WeatherWrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={clsx(
        "mt-4 md:mt-10 md:col-span-2 px-2 py-4 border rounded",
        className
      )}
    >
      {children}
    </div>
  );
};

export const Weather = async () => {
  const weather = await getWeather();

  if (!weather || "error" in weather) {
    return <WeatherError error={weather?.error} />;
  }

  return (
    <WeatherWrapper>
      <div>Temperature: {weather.temperature}</div>
      <div>Location: {weather.location}</div>
    </WeatherWrapper>
  );
};

export const WeatherLoading = () => {
  return (
    <WeatherWrapper>
      <div className="space-y-3">
        <div className="w-32 h-4 animate-pulse bg-gray-500 rounded"></div>
        <div className="w-48 h-4 animate-pulse bg-gray-500 rounded"></div>
      </div>
    </WeatherWrapper>
  );
}

export const WeatherError = ({ error }: { error?: string }) => {
  return (
    <WeatherWrapper className="border-red-500 bg-red-100 flex flex-col items-center w-full">
      <div className="text-red-500">Something went wrong.</div>
      {error ? <div className="text-red-500 text-xs font-bold">{error}</div> : null}
    </WeatherWrapper>
  );
};
