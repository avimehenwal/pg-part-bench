import { Injectable } from "@nestjs/common";
import {
  GranularBenchmarkRepository,
  type GranularityKey,
  type GranularWindowResult,
} from "../repositories/granular_benchmark.repository";
import { SampleRepository } from "../repositories/sample.repository";

/** Hours before toTs for each named window */
const WINDOW_HOURS: Record<string, number> = {
  "2 hours":   2,
  "6 hours":   6,
  "16 hours":  16,
  "24 hours":  24,
  "2 days":    48,
  "3 days":    72,
  "1 week":    168,
  "2 weeks":   336,
  "30 days":   720,
  "60 days":   1_440,
  "90 days":   2_160,
  "180 days":  4_320,
};

type WindowDef = { label: string; hours: number };

const GRANULARITY_CONFIG: Record<GranularityKey, {
  label: string;
  truncUnit: string;
  description: string;
  insight: string;
  windows: WindowDef[];
}> = {
  hourly: {
    label: "Hourly Samples",
    truncUnit: "hour",
    description:
      "Groups all readings into 1-hour buckets using date_trunc('hour'). " +
      "Ideal for intraday monitoring and short-term trend analysis.",
    insight:
      "Expect partition pruning to help most on narrow windows where only 1–2 daily " +
      "child partitions are touched. As the window widens across multiple days, overhead " +
      "per partition grows and can offset the pruning benefit.",
    windows: [
      { label: "2 hours",  hours: 2   },
      { label: "6 hours",  hours: 6   },
      { label: "16 hours", hours: 16  },
      { label: "24 hours", hours: 24  },
      { label: "2 days",   hours: 48  },
      { label: "1 week",   hours: 168 },
    ],
  },
  daily: {
    label: "Daily Samples",
    truncUnit: "day",
    description:
      "Groups readings into 1-day buckets. One row per day with avg CPU, avg temperature, " +
      "and sample count. Used for day-over-day comparisons and SLA reporting.",
    insight:
      "Daily bucketing reads the same rows as hourly but produces fewer output rows. " +
      "The scan cost dominates, so performance differences between partitioned and " +
      "unpartitioned are similar to the hourly case.",
    windows: [
      { label: "1 day",   hours: 24  },
      { label: "3 days",  hours: 72  },
      { label: "1 week",  hours: 168 },
      { label: "2 weeks", hours: 336 },
      { label: "30 days", hours: 720 },
      { label: "90 days", hours: 2_160 },
    ],
  },
  weekly: {
    label: "Weekly Samples",
    truncUnit: "week",
    description:
      "Groups readings into ISO week buckets (Monday-start) using date_trunc('week'). " +
      "Useful for weekly trend reports and capacity planning.",
    insight:
      "Each week bucket spans 7 daily partitions. Wider windows touch many more partitions, " +
      "so the partition-planning overhead (choosing which child tables to scan) grows faster " +
      "than for the unpartitioned case.",
    windows: [
      { label: "1 week",   hours: 168   },
      { label: "2 weeks",  hours: 336   },
      { label: "30 days",  hours: 720   },
      { label: "60 days",  hours: 1_440 },
      { label: "90 days",  hours: 2_160 },
      { label: "180 days", hours: 4_320 },
    ],
  },
  monthly: {
    label: "Monthly Samples",
    truncUnit: "month",
    description:
      "Groups readings into calendar-month buckets. Returns one row per month with " +
      "aggregate CPU/temperature stats. Common for billing and executive dashboards.",
    insight:
      "Monthly queries scan large time windows that span many daily partitions. " +
      "The partition-pruning benefit depends on how tightly the day boundaries align " +
      "with the partman daily schedule.",
    windows: [
      { label: "30 days",  hours: 720   },
      { label: "60 days",  hours: 1_440 },
      { label: "90 days",  hours: 2_160 },
      { label: "180 days", hours: 4_320 },
    ],
  },
  yearly: {
    label: "Yearly Samples",
    truncUnit: "year",
    description:
      "Groups readings into calendar-year buckets. Typically returns only a handful of " +
      "rows but requires scanning all in-range data. Good for year-over-year comparisons.",
    insight:
      "Yearly queries span the widest range. With pg_partman's daily partitions, " +
      "the planner must consider hundreds of child tables even when many are empty. " +
      "This benchmark exposes the per-partition planning overhead at scale.",
    windows: [
      { label: "30 days",  hours: 720   },
      { label: "90 days",  hours: 2_160 },
      { label: "180 days", hours: 4_320 },
    ],
  },
};

export interface GranularWindowOutput extends GranularWindowResult {
  windowLabel: string;
  windowHours: number;
}

export interface GranularityOutput {
  id: GranularityKey;
  label: string;
  truncUnit: string;
  description: string;
  insight: string;
  windows: GranularWindowOutput[];
  summary: {
    fastestWindowLabel: string;
    slowestWindowLabel: string;
    avgPctChange: number;
    bestPctChange: number;
    worstPctChange: number;
  };
}

export interface GranularBenchmarkResponse {
  request: { runs: number; toTs: Date };
  granularities: GranularityOutput[];
}

@Injectable()
export class GranularBenchmarkService {
  constructor(
    private readonly repo: GranularBenchmarkRepository,
    private readonly sampleRepo: SampleRepository,
  ) {}

  async runAll(params: { runs: number; toTs?: string }): Promise<GranularBenchmarkResponse> {
    const boundsRows = await this.sampleRepo.getTimeBounds();
    const maxTime = boundsRows[0]?.max_time;
    const toTs = params.toTs ? new Date(params.toTs) : maxTime ? new Date(maxTime) : new Date();

    const granularityKeys = Object.keys(GRANULARITY_CONFIG) as GranularityKey[];

    const granularities: GranularityOutput[] = await Promise.all(
      granularityKeys.map(async (key) => {
        const cfg = GRANULARITY_CONFIG[key];
        const windows = await Promise.all(
          cfg.windows.map(async (win) => {
            const fromTs = new Date(toTs.getTime() - win.hours * 3_600_000);
            const result = await this.repo.runWindow(key, { fromTs, toTs }, params.runs);
            return { ...result, windowLabel: win.label, windowHours: win.hours };
          }),
        );

        const pcts = windows.map((w) => w.pctChange);
        const best = Math.max(...pcts);
        const worst = Math.min(...pcts);

        return {
          id: key,
          label: cfg.label,
          truncUnit: cfg.truncUnit,
          description: cfg.description,
          insight: cfg.insight,
          windows,
          summary: {
            fastestWindowLabel: windows.find((w) => w.pctChange === best)?.windowLabel ?? "",
            slowestWindowLabel: windows.find((w) => w.pctChange === worst)?.windowLabel ?? "",
            avgPctChange: round(pcts.reduce((a, b) => a + b, 0) / pcts.length),
            bestPctChange: round(best),
            worstPctChange: round(worst),
          },
        };
      }),
    );

    return { request: { runs: params.runs, toTs }, granularities };
  }
}

function round(n: number) { return Math.round(n * 100) / 100; }

export { GRANULARITY_CONFIG, WINDOW_HOURS };
