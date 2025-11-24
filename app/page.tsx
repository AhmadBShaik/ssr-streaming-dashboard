import { Suspense } from "react";
import { Analytics, AnalyticsError, AnalyticsLoading } from "./components/Analytics";
import { News, NewsError, NewsLoading } from "./components/News";
import { RecentLogs, RecentLogsError, RecentLogsLoading } from "./components/RecentLogs";
import { Weather, WeatherError, WeatherLoading } from "./components/Weather";
import { ErrorBoundary } from "./components/ErrorBoundary";

export default function Home() {
  return (
    <div className="max-w-3xl w-full grid md:grid-cols-2 mx-auto gap-2 md:gap-4 px-2">
      <ErrorBoundary fallback={<WeatherError/>}>
        <Suspense fallback={<WeatherLoading/>}>
          <Weather />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<AnalyticsError/>}>
        <Suspense fallback={<AnalyticsLoading/>}>
          <Analytics />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<RecentLogsError/>}>
        <Suspense fallback={<RecentLogsLoading/>}>
          <RecentLogs />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<NewsError/>}>
        <Suspense fallback={<NewsLoading/>}>
          <News />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
