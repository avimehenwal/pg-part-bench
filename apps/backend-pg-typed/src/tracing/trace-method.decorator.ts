import { SpanStatusCode } from "@opentelemetry/api";
import { getBenchmarkTracer } from "./instrumentation";

export function TraceMethod(spanName?: string): MethodDecorator {
  return (
    _target: object,
    propertyKey: string | symbol,
    descriptor: PropertyDescriptor,
  ) => {
    const originalMethod = descriptor.value as (...args: unknown[]) => unknown;
    const methodName = String(propertyKey);

    const tracedMethod = function (this: unknown, ...args: unknown[]) {
      const tracer = getBenchmarkTracer();
      const resolvedSpanName = spanName ?? methodName;

      return tracer.startActiveSpan(resolvedSpanName, async (span) => {
        try {
          const result = originalMethod.apply(this, args);
          return await Promise.resolve(result);
        } catch (error) {
          span.recordException(error as Error);
          span.setStatus({ code: SpanStatusCode.ERROR, message: String(error) });
          throw error;
        } finally {
          span.end();
        }
      });
    };

    // Preserve Nest and Swagger metadata set by other decorators (e.g. @Get, @Post).
    for (const metadataKey of Reflect.getMetadataKeys(originalMethod)) {
      const metadataValue = Reflect.getMetadata(metadataKey, originalMethod);
      Reflect.defineMetadata(metadataKey, metadataValue, tracedMethod);
    }

    descriptor.value = tracedMethod;

    return descriptor;
  };
}
