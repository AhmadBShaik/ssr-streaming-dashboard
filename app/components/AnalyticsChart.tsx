"use client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
interface IAnalyticsChart {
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

const labelsConfig = {
  totalUsers: "Total Users",
  activeUsers: "Active Users",
  pageViews: "Page Views",
  conversions: "Conversions",
  bounceRate: "Bounce Rate",
};
export const AnalyticsChart = ({
  analytics,
}: {
  analytics: IAnalyticsChart;
}) => {
  return (
    <div className="grid md:grid-cols-2 gap-2">
      <div className="grid md:grid-cols-2 gap-2">
        {Object.entries(analytics.metrics).map(([key, value]) => {
          return (
            <div key={key} className="py-1 px-2 border rounded">
              <div className="space-y-2">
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
