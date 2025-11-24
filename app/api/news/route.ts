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
    category: "Top Stories",
    articles: [
      {
        id: "news-1",
        title: "OpenAI Releases New Streaming Architecture",
        source: "TechCrunch",
        url: "https://example.com/article-1",
        publishedAt: "2025-01-30T09:10:00Z",
      },
      {
        id: "news-2",
        title: "India’s Startup Ecosystem Hits Record Growth",
        source: "Economic Times",
        url: "https://example.com/article-2",
        publishedAt: "2025-01-30T08:55:00Z",
      },
      {
        id: "news-3",
        title: "New Breakthrough in Solar Efficiency",
        source: "BBC",
        url: "https://example.com/article-3",
        publishedAt: "2025-01-30T08:40:00Z",
      },
    ],
  };

  return Response.json(data);
}
