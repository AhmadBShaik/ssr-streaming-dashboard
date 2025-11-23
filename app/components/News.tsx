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
const getNews = async () => {
  const hdrs = await headers();
  const host = hdrs.get("host");
  const protocol =
    process.env.NODE_ENV === "development" || host === "localhost:3000"
      ? "http"
      : "https";

  const res = await fetch(`${protocol}://${host}/api/news`);
  return res.json();
};
export const News = async () => {
  const news = (await getNews()) as NewsData;

  return (
    <div className="grid gap-2">
      {news.articles.map((news) => (
        <div key={news.id} className="border p-2">
          <div>{news.title}</div>
          <div>{news.source}</div>
          <div>{news.publishedAt}</div>
        </div>
      ))}
    </div>
  );
};
