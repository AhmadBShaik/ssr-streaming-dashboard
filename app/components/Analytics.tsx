import React from "react";
import { AnalyticsChart } from "./AnalyticsChart";
import { headers } from "next/headers";

const getAnalytics = async () => {
  const hdrs = await headers();
  const host = hdrs.get("host");
  const protocol =
    process.env.NODE_ENV === "development" || host === "localhost:3000"
      ? "http"
      : "https";

  const res = await fetch(`${protocol}://${host}/api/analytics`);
  return res.json();
};
export const Analytics = async () => {
  const analytics = await getAnalytics();

  return (
    <div className="md:col-span-2">
      <AnalyticsChart analytics={analytics} />
    </div>
  );
};
