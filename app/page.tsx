import { Suspense } from "react";
import { Analytics } from "./components/Analytics";
import { News } from "./components/News";
import { RecentLogs } from "./components/RecentLogs";
import { Weather } from "./components/Weather";
import { ErrorBoundary } from "./components/ErrorBoundary";

export default function Home() {
  return (
    <div className="max-w-3xl w-full grid md:grid-cols-2 mx-auto gap-2 md:gap-4 px-2">
      <ErrorBoundary fallback={<div>Something went wrong.</div>}>
        <Suspense fallback={<div>loading</div>}>
          <Weather />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<div>Something went wrong.</div>}>
        <Suspense fallback={<div>loading</div>}>
          <Analytics />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<div>Something went wrong.</div>}>
        <Suspense fallback={<div>loading</div>}>
          <RecentLogs />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary fallback={<div>Something went wrong.</div>}>
        <Suspense fallback={<div>loading</div>}>
          <News />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
