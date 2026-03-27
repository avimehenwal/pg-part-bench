import { Global, Module } from "@nestjs/common";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { QueryPlanCollector } from "./query-plan.collector";
import { RequestTracingInterceptor } from "./request-tracing.interceptor";
import { TracingService } from "./tracing.service";

@Global()
@Module({
  providers: [
    TracingService,
    QueryPlanCollector,
    {
      provide: APP_INTERCEPTOR,
      useClass: RequestTracingInterceptor,
    },
  ],
})
export class TracingModule {}