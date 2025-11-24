import { waitRandomDelay } from "@/utils/helpers";

export async function GET() {
  await waitRandomDelay();

  if (Math.random() < 0.2) {
    return new Response(
      JSON.stringify({ error: "Random simulated server error" }),
      { status: 500 }
    );
  }

  const data = {
    id: "analytics-dashboard",
    metrics: {
      totalUsers: 12450,
      activeUsers: 870,
      pageViews: 94532,
      conversions: 312,
      bounceRate: 41.2,
    },
    chartData: [
      { time: "09:00", value: 120 },
      { time: "10:00", value: 210 },
      { time: "11:00", value: 180 },
      { time: "12:00", value: 260 },
      { time: "13:00", value: 310 },
    ],
    updatedAt: "2025-02-01T10:45:00Z",
  };

  return Response.json(data);
}
