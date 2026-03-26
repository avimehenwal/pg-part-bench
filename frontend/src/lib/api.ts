export type BenchmarkResponse = {
  request: {
    deviceId: number;
    fromTs: string;
    toTs: string;
    runs: number;
    windowHours: number;
  };
  benchmark: {
    unpartitionedDurations: number[];
    partitionedDurations: number[];
    unpartitionedAverageMs: number;
    partitionedAverageMs: number;
  };
  chartData: {
    unpartitionedAgg: Array<{
      hour_bucket: string | null;
      avg_cpu_usage: number | null;
      avg_temperature: number | null;
      samples: number | null;
    }>;
    partitionedAgg: Array<{
      hour_bucket: string | null;
      avg_cpu_usage: number | null;
      avg_temperature: number | null;
      samples: number | null;
    }>;
  };
  queryPlan: {
    unpartitionedPlan: Array<Record<string, unknown>>;
    partitionedPlan: Array<Record<string, unknown>>;
  };
};

export async function fetchBenchmark(params: {
  deviceId: number;
  runs: number;
  windowHours: number;
}) {
  const apiBase = import.meta.env.VITE_BENCHMARK_API_BASE_URL ?? "http://localhost:4000";
  const search = new URLSearchParams({
    deviceId: String(params.deviceId),
    runs: String(params.runs),
    windowHours: String(params.windowHours),
  });

  const response = await fetch(`${apiBase}/api/benchmark?${search.toString()}`);
  if (!response.ok) {
    throw new Error(`Benchmark request failed with ${response.status}`);
  }

  return (await response.json()) as BenchmarkResponse;
}
