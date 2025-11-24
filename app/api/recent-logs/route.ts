import { waitRandomDelay } from "@/utils/helpers";

export async function GET() {
  await waitRandomDelay();

  if (Math.random() < 0.5) {
    return new Response(
      JSON.stringify({ error: "Random simulated server error" }),
      { status: 500 }
    );
  }

  const data = {
    logs: [
      {
        id: "log-1",
        timestamp: "2025-02-01T10:48:00Z",
        message: "User #391 checked out successfully",
        level: "info",
      },
      {
        id: "log-2",
        timestamp: "2025-02-01T10:47:22Z",
        message: "Payment retry triggered for Order #1281",
        level: "warning",
      },
      {
        id: "log-3",
        timestamp: "2025-02-01T10:46:10Z",
        message: "User #402 logged in",
        level: "info",
      },
      {
        id: "log-4",
        timestamp: "2025-02-01T10:45:30Z",
        message: "API rate limit hit by client #95",
        level: "error",
      },
    ],
    count: 4,
  };

  return Response.json(data);
}
