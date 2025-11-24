import { waitRandomDelay } from "@/utils/helpers";

export async function GET() {
  await waitRandomDelay();

  if (Math.random() < 0.2) {
    return new Response(
      JSON.stringify({ error: "Random simulated server error" }),
      { status: 500 }
    );
  }

  if (Math.random() < 0.75) {
    return new Response(
      null,
      { status: 200 }
    );
  }

  const data = {
    id: "weather-hyderabad",
    location: "Hyderabad, India",
    temperature: 31, // °C
    feelsLike: 33,
    condition: "Partly Cloudy",
    humidity: 62, // %
    windSpeed: 12, // km/h
    icon: "cloud-sun", // for UI
    lastUpdated: "2025-02-01T10:30:00Z",
  };

  return Response.json(data);
}
