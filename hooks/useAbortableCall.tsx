import { useEffect, useRef, useState } from "react";

type AsyncFnWithValues<TValues, TResult> = (
  values: TValues,
  options: { signal: AbortSignal }
) => Promise<TResult | undefined>;

type AsyncFnSignalOnly<TResult> = (options: {
  signal: AbortSignal;
}) => Promise<TResult | undefined>;

// --- Overloads ---
export function useAbortableCall<TValues, TResult>(
  asyncFn: AsyncFnWithValues<TValues, TResult>,
  onSuccess?: (
    result: TResult
  ) => Promise<void | null | undefined> | void | null | undefined,
  onError?: (err: unknown) => void,
  onLoad?: (isPending: boolean) => void
): { onSubmit: (values: TValues) => void; isPending: boolean };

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
  const [isPending, setIsPending] = useState(false);

  const onSubmit = async (values?: TValues) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsPending(true);
    onLoad?.(true);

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

      if (result) await onSuccess?.(result);
    } catch (err) {
      const aborted =
        (err as any)?.name === "AbortError" ||
        ((err as any)?.code === "ERR_CANCELED" &&
          abortControllerRef.current?.signal.aborted);

      if (aborted) return;

      onError?.(err);
      console.error("Abortable submit error:", err);
    } finally {
      setIsPending(false);
      onLoad?.(false);
      abortControllerRef.current = null;
    }
  };

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  // TODO: Return an Array for better renaming
  return { onSubmit, isPending };
}
