import { clsx } from "clsx";
import { headers } from "next/headers";
import React from "react";
interface NewsData {
  category: string;
  articles: Array<{
    id: string;
    title: string;
    source: string;
    url: string;
    publishedAt: string;
  }>;
}
const getNews = async (): Promise<
  NewsData | { error: any } | null
> => {
  const hdrs = await headers();
  const host = hdrs.get("host");
  const protocol =
    process.env.NODE_ENV === "development" || host === "localhost:3000"
      ? "http"
      : "https";

  try {
    const res = await fetch(`${protocol}://${host}/api/news`, {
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

export const NewsWrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={clsx("grid gap-2", className)}>{children}</div>;
};

export const News = async () => {
  const news = (await getNews())
if (!news || "error" in news) {
    return <NewsError error={news?.error} />;
  }

  return (
    <NewsWrapper>
      {news.articles.map((news) => (
        <div key={news.id} className="border p-2 rounded">
          <div>{news.title}</div>
          <div>{news.source}</div>
          <div>{news.publishedAt}</div>
        </div>
      ))}
    </NewsWrapper>
  );
};

export const NewsLoading = async () => {
  return (
    <NewsWrapper>
      {Array.from({ length: 3 }).map((_, index: number) => (
        <div key={`news-${index}`} className="border p-2 space-y-2">
          <div className="h-4 animate-pulse bg-gray-500"></div>
          <div className="h-4 animate-pulse bg-gray-500"></div>
          <div className="h-4 animate-pulse bg-gray-500"></div>
        </div>
      ))}
    </NewsWrapper>
  );
};

export const NewsError = async ({ error }: { error?: string }) => {
  return (
    <NewsWrapper className="min-h-64 border rounded border-red-500 bg-red-100 flex flex-col items-center justify-center w-full">
      <div>
        <div className="text-red-500">Something went wrong.</div>
        {error ? (
          <div className="text-red-500 text-xs font-bold text-center">{error}</div>
        ) : null}
      </div>
    </NewsWrapper>
  );
};
