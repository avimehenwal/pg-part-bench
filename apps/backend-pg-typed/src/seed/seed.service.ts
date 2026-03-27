import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { SeedRepository } from "./seed.repository";
import { EnvironmentVariables } from "../config/env.validation";
import { TraceMethod } from "../tracing/trace-method.decorator";

const defaultSeedCsvPath = "/workspace/db/data/time_series_seed_1m.csv";

@Injectable()
export class SeedService {
  constructor(
    private readonly seedRepository: SeedRepository,
    private readonly configService: ConfigService<EnvironmentVariables, true>,
  ) {}

  @TraceMethod("service.seed")
  reseedDatabase() {
    const csvPath = this.configService.get("SEED_CSV_PATH", { infer: true }) ?? defaultSeedCsvPath;
    return this.seedRepository.reseedFromCsv(csvPath);
  }
}
