import { Injectable } from "@nestjs/common";
import { ScenariosRepository, type ScenarioResult } from "./scenarios.repository";
import { SampleRepository } from "../sample/sample.repository";
import { TraceMethod } from "../tracing/trace-method.decorator";

export interface ScenarioMeta {
  id: string;
  label: string;
  description: string;
  windowLabel: string;
}

export interface ScenarioOutput extends ScenarioMeta, ScenarioResult {}

export interface ScenariosResponse {
  request: {
    deviceId: number;
    fromTs: Date;
    toTs: Date;
    runs: number;
    windowHours: number;
    narrowWindowHours: number;
  };
  scenarios: ScenarioOutput[];
  summary: {
    bestPartitionedGainPct: number;
    worstPartitionedLossPct: number;
    avgPctChange: number;
    scenarioWithBiggestGain: string;
    scenarioWithBiggestLoss: string;
  };
}

const SCENARIO_META: Record<string, Omit<ScenarioMeta, "id">> = {
  hourly_avg: {
    label: "Hourly Avg (device)",
    description: "Hourly CPU/temp aggregation filtered to a single device over the main window",
    windowLabel: "main",
  },
  daily_agg: {
    label: "Daily Agg (all devices)",
    description: "Day-level bucketing across all devices — stresses partition range elimination",
    windowLabel: "main",
  },
  status_count: {
    label: "Status Count",
    description: "Hash-aggregate by low-cardinality status column over main time window",
    windowLabel: "main",
  },
  top_devices: {
    label: "Top 10 Devices",
    description: "Ranking query: GROUP BY device_id → sort by avg CPU → LIMIT 10",
    windowLabel: "main",
  },
  minute_bucket: {
    label: "Minute Bucket (device)",
    description: "Fine-grained minute bucketing for a single device over the narrow window",
    windowLabel: "narrow",
  },
  multi_device_hourly: {
    label: "Multi-Device Hourly",
    description: "Hourly buckets across ALL devices simultaneously — large GROUP BY output",
    windowLabel: "main",
  },
};

@Injectable()
export class ScenariosService {
  constructor(
    private readonly scenariosRepository: ScenariosRepository,
    private readonly sampleRepository: SampleRepository,
  ) {}

  @TraceMethod("service.scenarios")
  async runAllScenarios(params: {
    deviceId: number;
    windowHours: number;
    narrowWindowHours: number;
    runs: number;
    toTs?: string;
  }): Promise<ScenariosResponse> {
    const boundsRows = await this.sampleRepository.getTimeBounds();
    const maxTime = boundsRows[0]?.max_time;
    const fallbackToTs = maxTime ? new Date(maxTime) : new Date("2026-01-07T00:00:00Z");
    const toTs = params.toTs ? new Date(params.toTs) : fallbackToTs;

    const fromTs = new Date(toTs.getTime() - params.windowHours * 3_600_000);
    const narrowFromTs = new Date(toTs.getTime() - params.narrowWindowHours * 3_600_000);

    const mainParams = { fromTs, toTs };
    const deviceMainParams = { deviceId: params.deviceId, fromTs, toTs };
    const deviceNarrowParams = { deviceId: params.deviceId, fromTs: narrowFromTs, toTs };

    const [hourlyAvg, dailyAgg, statusCount, topDevices, minuteBucket, multiDeviceHourly] =
      await Promise.all([
        this.scenariosRepository.runHourlyAvg(deviceMainParams, params.runs),
        this.scenariosRepository.runDailyAgg(mainParams, params.runs),
        this.scenariosRepository.runStatusCount(mainParams, params.runs),
        this.scenariosRepository.runTopDevices(mainParams, params.runs),
        this.scenariosRepository.runMinuteBucket(deviceNarrowParams, params.runs),
        this.scenariosRepository.runMultiDeviceHourly(mainParams, params.runs),
      ]);

    const rawResults: Array<{ id: string; result: ScenarioResult }> = [
      { id: "hourly_avg", result: hourlyAvg },
      { id: "daily_agg", result: dailyAgg },
      { id: "status_count", result: statusCount },
      { id: "top_devices", result: topDevices },
      { id: "minute_bucket", result: minuteBucket },
      { id: "multi_device_hourly", result: multiDeviceHourly },
    ];

    const scenarios: ScenarioOutput[] = rawResults.map(({ id, result }) => ({
      id,
      ...SCENARIO_META[id],
      ...result,
    }));

    const pctChanges = scenarios.map((s) => s.pctChange);
    const bestGain = Math.max(...pctChanges);
    const worstLoss = Math.min(...pctChanges);

    return {
      request: {
        deviceId: params.deviceId,
        fromTs,
        toTs,
        runs: params.runs,
        windowHours: params.windowHours,
        narrowWindowHours: params.narrowWindowHours,
      },
      scenarios,
      summary: {
        bestPartitionedGainPct: round(bestGain),
        worstPartitionedLossPct: round(worstLoss),
        avgPctChange: round(pctChanges.reduce((a, b) => a + b, 0) / pctChanges.length),
        scenarioWithBiggestGain: scenarios.find((s) => s.pctChange === bestGain)?.label ?? "",
        scenarioWithBiggestLoss: scenarios.find((s) => s.pctChange === worstLoss)?.label ?? "",
      },
    };
  }
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
