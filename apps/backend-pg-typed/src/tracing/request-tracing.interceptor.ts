import { randomUUID } from "node:crypto";
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from "@nestjs/common";
import { ROOT_CONTEXT, SpanStatusCode, context, trace } from "@opentelemetry/api";
import { Observable } from "rxjs";
import { finalize } from "rxjs/operators";
import { QueryPlanCollector } from "./query-plan.collector";
import { drainCapturedQueries, runWithRequestContext } from "./request-context";
import { getBenchmarkTracer } from "./instrumentation";
import { requestCounter } from "./observability";

@Injectable()
export class RequestTracingInterceptor implements NestInterceptor {
  constructor(private readonly queryPlanCollector: QueryPlanCollector) {}

  intercept(executionContext: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (executionContext.getType() !== "http") {
      return next.handle();
    }

    const httpContext = executionContext.switchToHttp();
    const request = httpContext.getRequest<{
      method?: string;
      route?: { path?: string };
      originalUrl?: string;
      url?: string;
    }>();
    const response = httpContext.getResponse<{ statusCode?: number }>();

    const method = request.method ?? "UNKNOWN";
    const route = request.route?.path ?? request.originalUrl ?? request.url ?? "unknown_route";
    const requestId = randomUUID();

    requestCounter.add(1, { method, route });

    const tracer = getBenchmarkTracer();
    const rootSpan = tracer.startSpan(`http ${method} ${route}`, undefined, ROOT_CONTEXT);
    const activeContext = trace.setSpan(ROOT_CONTEXT, rootSpan);

    return runWithRequestContext(requestId, () =>
      new Observable<unknown>((subscriber) => {
        context.with(activeContext, () => {
          next.handle().subscribe({
            next: (value) => subscriber.next(value),
            error: (error) => {
              rootSpan.recordException(error as Error);
              rootSpan.setStatus({ code: SpanStatusCode.ERROR, message: String(error) });
              subscriber.error(error);
            },
            complete: () => subscriber.complete(),
          });
        });
      }).pipe(
        finalize(() => {
          const statusCode = response.statusCode ?? 0;
          rootSpan.setAttribute("http.method", method);
          rootSpan.setAttribute("http.route", route);
          rootSpan.setAttribute("http.status_code", statusCode);

          if (statusCode >= 500) {
            rootSpan.setStatus({ code: SpanStatusCode.ERROR });
          } else {
            rootSpan.setStatus({ code: SpanStatusCode.OK });
          }

          rootSpan.end();

          const capturedQueries = drainCapturedQueries();
          this.queryPlanCollector.collectAsync(capturedQueries, {
            method,
            route,
            statusCode,
          });
        }),
      ),
    );
  }
}
