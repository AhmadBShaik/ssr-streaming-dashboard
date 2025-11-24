"use client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {  IAnalyticsMetricsAndChart } from "./Analytics";

const labelsConfig = {
  totalUsers: "Total Users",
  activeUsers: "Active Users",
  pageViews: "Page Views",
  conversions: "Conversions",
  bounceRate: "Bounce Rate",
};

export const AnalyticsMetricsAndChart = ({
  analytics,
}: {
  analytics:  IAnalyticsMetricsAndChart | {
    error: any;
} | null;
}) => {

    if (!analytics || "error" in analytics) {
      return <AnalyticsMetricsAndChartError error={analytics?.error} />;
    }
  return (
    <div className="grid md:grid-cols-2 gap-2">
      <div className="grid md:grid-cols-2 gap-2">
        {Object.entries(analytics.metrics).map(([key, value]) => {
          return (
            <div key={key} className="py-1 px-2 border rounded">
              <div className="space-y-1">
                <div className="text-lg">
                  {labelsConfig[key as keyof typeof analytics.metrics]}
                </div>
                <div className="text-lg font-bold">{value}</div>
              </div>
            </div>
          );
        })}
      </div>
      <AreaChart
        style={{
          width: "100%",
          maxWidth: "700px",
          maxHeight: "70vh",
          aspectRatio: 1.618,
        }}
        responsive
        data={analytics.chartData}
        margin={{
          top: 20,
          right: 0,
          left: 0,
          bottom: 0,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="value" stroke="#8884d8" fill="#8884d8" />
      </AreaChart>
    </div>
  );
};

export const AnalyticsMetricsAndChartLoading = () => {
  return (
    <div className="grid md:grid-cols-2 gap-2">
      <div className="grid md:grid-cols-2 gap-2">
        {Array.from({ length: 6 }).map((_, index) => {
          return (
            <div
              key={`analytics-${index}`}
              className="py-1 px-2 border rounded"
            >
              <div className="space-y-2">
                <div className="h-6 bg-gray-500 animate-pulse"></div>
                <div className="h-6 bg-gray-500 animate-pulse"></div>
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          width: "100%",
          maxWidth: "700px",
          maxHeight: "70vh",
          aspectRatio: 1.618,
        }}
        className="p-2"
      >
        <div className="bg-gray-500 animate-pulse h-full w-full"></div>
      </div>
    </div>
  );
};

export const AnalyticsMetricsAndChartError = ({
  error,
}: {
  error?: string;
}) => {
  return (
    <div className="aspect-10/3 flex flex-col justify-center items-center border border-red-500 rounded bg-red-100">
      <div className="text-red-500">Something went wrong.</div>
      {error ? <div className="text-red-500 text-xs font-bold">{error}</div> : null}
    </div>
  );
};
