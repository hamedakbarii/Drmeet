import { useEffect, useRef, useTransition } from "react";

// 1. If asyncFn uses values
type AsyncFnWithValues<TValues, TResult> = (
  values: TValues,
  options: { signal: AbortSignal }
) => Promise<TResult>;

// 2. If asyncFn only uses signal
type AsyncFnSignalOnly<TResult> = (options: {
  signal: AbortSignal;
}) => Promise<TResult>;

export function useAbortableCall<TValues = void, TResult = void>(
  asyncFn: AsyncFnWithValues<TValues, TResult> | AsyncFnSignalOnly<TResult>,
  onSuccess?: (result: TResult) => void,
  onError?: (err: unknown) => void,
  onLoad?: (isPending: boolean) => void
) {
  const abortControllerRef = useRef<AbortController | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = async (values?: TValues) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    startTransition(async () => {
      try {
        let result: TResult | null = null;
        if (asyncFn.length === 2) {
          // @ts-expect-error - TS can't infer overload at runtime
          result = await asyncFn(values, { signal: controller.signal });
        } else {
          // @ts-expect-error
          result = await asyncFn({ signal: controller.signal });
        }
        if (result) onSuccess?.(result);
      } catch (err) {
        if (
          (err as any)?.name === "AbortError" ||
          (err as any)?.code === "ERR_CANCELED"
        ) {
          return;
        }
        onError?.(err);
        console.error("Abortable submit error:", err);
      }
    });
  };

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  useEffect(() => {
    onLoad?.(isPending);
  }, [isPending]);

  return { onSubmit, isPending };
}
