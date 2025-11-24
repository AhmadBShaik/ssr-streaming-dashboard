import { clsx } from "clsx";
import { headers } from "next/headers";
import React from "react";

interface RecentLogsData {
  logs: Array<{
    id: string;
    timestamp: string;
    message: string;
    level: string;
  }>;
  count: number;
}
const getRecentLogs = async (): Promise<
  RecentLogsData | { error: any } | null
> => {
  const hdrs = await headers();
  const host = hdrs.get("host");
  const protocol =
    process.env.NODE_ENV === "development" || host === "localhost:3000"
      ? "http"
      : "https";

  try {
    const res = await fetch(`${protocol}://${host}/api/recent-logs`, {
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

export const RecentLogsWrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={clsx("grid gap-2", className)}>{children}</div>;
};

export const RecentLogs = async () => {
  const recentLogs = await getRecentLogs();

  if (!recentLogs || "error" in recentLogs) {
    return <RecentLogsError error={recentLogs?.error} />;
  }

  return (
    <RecentLogsWrapper>
      {recentLogs.logs.map((log) => (
        <div key={log.id} className="border p-2 rounded">
          <div>{log.timestamp}</div>
          <div>{log.message}</div>
          <div>{log.level}</div>
        </div>
      ))}
    </RecentLogsWrapper>
  );
};

export const RecentLogsLoading = () => {
  return (
    <RecentLogsWrapper>
      {Array.from({ length: 4 }).map((_, index: number) => (
        <div key={`recent-logs-${index}`} className="border p-2 space-y-2">
          <div className="h-4 animate-pulse bg-gray-500"></div>
          <div className="h-4 animate-pulse bg-gray-500"></div>
          <div className="h-4 animate-pulse bg-gray-500"></div>
        </div>
      ))}
    </RecentLogsWrapper>
  );
};

export const RecentLogsError = ({ error }: { error?: string }) => {
  return (
    <RecentLogsWrapper className="min-h-64 border rounded border-red-500 bg-red-100 flex flex-col items-center justify-center w-full">
      <div>
        <div className="text-red-500">Something went wrong.</div>
        {error ? (
          <div className="text-red-500 text-xs font-bold text-center">{error}</div>
        ) : null}
      </div>
    </RecentLogsWrapper>
  );
};
