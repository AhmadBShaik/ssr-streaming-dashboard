import React from "react";
import { AnalyticsMetricsAndChart, AnalyticsMetricsAndChartError, AnalyticsMetricsAndChartLoading } from "./AnalyticsChart";
import { headers } from "next/headers";

export interface IAnalyticsMetricsAndChart {
  id: string;
  metrics: {
    totalUsers: number;
    activeUsers: number;
    pageViews: number;
    conversions: number;
    bounceRate: number;
  };
  chartData: Array<{ time: string; value: number }>;
  updatedAt: string;
}

const getAnalytics = async ():Promise<IAnalyticsMetricsAndChart | { error: any } | null> => {
  const hdrs = await headers();
  const host = hdrs.get("host");
  const protocol =
    process.env.NODE_ENV === "development" || host === "localhost:3000"
      ? "http"
      : "https";

  try {
    const res = await fetch(`${protocol}://${host}/api/analytics`, {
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
    console.error("Analytics fetch error:", e);
    return { error: "fetch-failed" };
  }
};

export const AnalyticsWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return <div className="md:col-span-2">{children}</div>;
};

export const Analytics = async () => {
  const analytics = await getAnalytics();

  return (
    <AnalyticsWrapper>
      <AnalyticsMetricsAndChart analytics={analytics} />
    </AnalyticsWrapper>
  );
};

export const AnalyticsLoading = async () => {
  return <AnalyticsWrapper>
    <AnalyticsMetricsAndChartLoading/>
  </AnalyticsWrapper>;
};

export const AnalyticsError = async () => {
  return <AnalyticsWrapper>
    <AnalyticsMetricsAndChartError/>
  </AnalyticsWrapper>;
};
