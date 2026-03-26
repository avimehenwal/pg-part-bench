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

export type ScenarioData = {
  id: string;
  label: string;
  description: string;
  windowLabel: string;
  unpartitionedDurations: number[];
  partitionedDurations: number[];
  unpartitionedAvgMs: number;
  partitionedAvgMs: number;
  /** Positive = partitioned faster; negative = partitioned slower */
  pctChange: number;
  unpartitionedPlan: unknown;
  partitionedPlan: unknown;
};

export type ScenariosResponse = {
  request: {
    deviceId: number;
    fromTs: string;
    toTs: string;
    runs: number;
    windowHours: number;
    narrowWindowHours: number;
  };
  scenarios: ScenarioData[];
  summary: {
    bestPartitionedGainPct: number;
    worstPartitionedLossPct: number;
    avgPctChange: number;
    scenarioWithBiggestGain: string;
    scenarioWithBiggestLoss: string;
  };
};

export type WindowAnalysis = {
  verdict: 'partitioned_faster' | 'similar' | 'partitioned_slower';
  verdictLabel: string;
  explanation: string;
  partitionsScanned: number | null;
  totalPartitions: number | null;
  pruningPct: number | null;
  planningTimeMs: number | null;
  execTimeMs: number | null;
  planningRatioPct: number | null;
};

export type GranularWindowData = {
  windowLabel: string;
  windowHours: number;
  unpartitionedDurations: number[];
  partitionedDurations: number[];
  unpartitionedAvgMs: number;
  partitionedAvgMs: number;
  pctChange: number;
  bucketCount: number;
  unpartitionedPlan: unknown;
  partitionedPlan: unknown;
  analysis: WindowAnalysis;
};

export type GranularityData = {
  id: string;
  label: string;
  truncUnit: string;
  description: string;
  insight: string;
  windows: GranularWindowData[];
  summary: {
    fastestWindowLabel: string;
    slowestWindowLabel: string;
    avgPctChange: number;
    bestPctChange: number;
    worstPctChange: number;
    analysisText: string;
  };
};

export type GranularResponse = {
  request: { runs: number; toTs: string };
  dataInfo: {
    totalRows: number;
    dateRange: string;
    partitionCount: number;
    rowsPerPartition: number;
  };
  granularities: GranularityData[];
};

const API_BASE = () => import.meta.env.VITE_BENCHMARK_API_BASE_URL ?? 'http://localhost:4000';

export async function fetchBenchmark(params: {
  deviceId: number;
  runs: number;
  windowHours: number;
}) {
  const search = new URLSearchParams({
    deviceId: String(params.deviceId),
    runs: String(params.runs),
    windowHours: String(params.windowHours),
  });

  const response = await fetch(`${API_BASE()}/api/benchmark?${search.toString()}`);
  if (!response.ok) {
    throw new Error(`Benchmark request failed with ${response.status}`);
  }

  return (await response.json()) as BenchmarkResponse;
}

export async function fetchScenarios(params: {
  deviceId: number;
  runs: number;
  windowHours: number;
  narrowWindowHours: number;
}): Promise<ScenariosResponse> {
  const search = new URLSearchParams({
    deviceId: String(params.deviceId),
    runs: String(params.runs),
    windowHours: String(params.windowHours),
    narrowWindowHours: String(params.narrowWindowHours),
  });

  const response = await fetch(`${API_BASE()}/api/scenarios?${search.toString()}`);
  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(`Scenarios request failed ${response.status}: ${body}`);
  }

  return (await response.json()) as ScenariosResponse;
}

export async function fetchGranular(params: { runs: number }): Promise<GranularResponse> {
  const search = new URLSearchParams({ runs: String(params.runs) });
  const response = await fetch(`${API_BASE()}/api/granular?${search.toString()}`);
  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(`Granular request failed ${response.status}: ${body}`);
  }
  return (await response.json()) as GranularResponse;
}
