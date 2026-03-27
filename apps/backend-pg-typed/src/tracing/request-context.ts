import { AsyncLocalStorage } from "node:async_hooks";

export interface CapturedQuery {
  text: string;
  values: unknown[];
}

interface RequestTraceContext {
  requestId: string;
  queries: CapturedQuery[];
}

const requestContext = new AsyncLocalStorage<RequestTraceContext>();

export function runWithRequestContext<T>(requestId: string, fn: () => T): T {
  return requestContext.run({ requestId, queries: [] }, fn);
}

export function captureQueryForAsyncExplain(query: CapturedQuery) {
  const store = requestContext.getStore();
  if (!store) {
    return;
  }

  if (store.queries.length >= 20) {
    return;
  }

  store.queries.push(query);
}

export function drainCapturedQueries(): CapturedQuery[] {
  const store = requestContext.getStore();
  if (!store || store.queries.length === 0) {
    return [];
  }

  const drained = [...store.queries];
  store.queries.length = 0;
  return drained;
}

export function getRequestId(): string | undefined {
  return requestContext.getStore()?.requestId;
}
