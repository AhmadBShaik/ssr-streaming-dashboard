import { headers } from "next/headers";
import React from "react";

interface RecentLogsData {
  logs: Array<{
    id: string;
    timestamp: string;
    message: string;
    level: string;
  }>;
  count: 4;
}
const getRecentLogs = async () => {
  const hdrs = await headers();
  const host = hdrs.get("host");
  const protocol =
    process.env.NODE_ENV === "development" || host === "localhost:3000"
      ? "http"
      : "https";

  const res = await fetch(`${protocol}://${host}/api/recent-logs`);
  return res.json();
};

export const RecentLogs = async () => {
  const recentLogs = (await getRecentLogs()) as RecentLogsData;

  return (
    <div className="grid gap-2">
      {recentLogs.logs.map((log) => (
        <div key={log.id} className="border p-2">
          <div>{log.timestamp}</div>
          <div>{log.message}</div>
          <div>{log.level}</div>
        </div>
      ))}
    </div>
  );
};
