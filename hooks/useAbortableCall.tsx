import { useEffect, useRef, useTransition } from "react";

type AsyncFnWithValues<TValues, TResult> = (
  values: TValues,
  options: { signal: AbortSignal }
) => Promise<TResult | undefined>;

type AsyncFnSignalOnly<TResult> = (options: {
  signal: AbortSignal;
}) => Promise<TResult | undefined>;

// --- Overloads ---
// Case 1: asyncFn with values
export function useAbortableCall<TValues, TResult>(
  asyncFn: AsyncFnWithValues<TValues, TResult>,
  onSuccess?: (
    result: TResult
  ) => Promise<void | null | undefined> | void | null | undefined,
  onError?: (err: unknown) => void,
  onLoad?: (isPending: boolean) => void
): { onSubmit: (values: TValues) => void; isPending: boolean };

// Case 2: asyncFn with signal only
export function useAbortableCall<TResult>(
  asyncFn: AsyncFnSignalOnly<TResult>,
  onSuccess?: (
    result: TResult
  ) => Promise<void | null | undefined> | void | null | undefined,
  onError?: (err: unknown) => void,
  onLoad?: (isPending: boolean) => void
): { onSubmit: () => void; isPending: boolean };

// --- Implementation ---
export function useAbortableCall<TValues, TResult>(
  asyncFn: AsyncFnWithValues<TValues, TResult> | AsyncFnSignalOnly<TResult>,
  onSuccess?: (
    result: TResult
  ) => Promise<void | null | undefined> | void | null | undefined,
  onError?: (err: unknown) => void,
  onLoad?: (isPending: boolean) => void
) {
  const abortControllerRef = useRef<AbortController | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = (values?: TValues) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    startTransition(async () => {
      try {
        let result: TResult | undefined;

        if (values !== undefined) {
          result = await (asyncFn as AsyncFnWithValues<TValues, TResult>)(
            values,
            { signal: controller.signal }
          );
        } else {
          result = await (asyncFn as AsyncFnSignalOnly<TResult>)({
            signal: controller.signal,
          });
        }

        if (result) {
          startTransition(async () => {
            await onSuccess?.(result);
          });
        }
      } catch (err) {
        if (
          (err as any)?.name === "AbortError" ||
          (err as any)?.code === "ERR_CANCELED"
        ) {
          return;
        }
        onError?.(err);
        console.error("Abortable submit error:", err);
      } finally {
        abortControllerRef.current = null;
      }
    });
  };

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  useEffect(() => {
    onLoad?.(isPending);
  }, [isPending, onLoad]);

  return { onSubmit, isPending };
}
