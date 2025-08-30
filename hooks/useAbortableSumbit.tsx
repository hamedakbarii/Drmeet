import { useEffect, useRef, useTransition } from "react";

type AsyncFnWithSignal<TArgs extends any[], TResult> = (...args: [...TArgs, { signal?: AbortSignal }]) => Promise<TResult>;

export function useAbortableSubmit<TArgs extends any[], TResult>(
  asyncFn: AsyncFnWithSignal<TArgs, TResult>,
  onSuccess?: (result: TResult) => void,
  onError?: (err: unknown) => void,
  onLoad?: (isPending: boolean) => void
) {
  const abortControllerRef = useRef<AbortController | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = async (...args: TArgs) => {
    // Cancel previous request if any
    abortControllerRef.current?.abort();

    const controller = new AbortController();
    abortControllerRef.current = controller;

    startTransition(async () => {
      try {
        // Inject signal as the last argument
        const result = await asyncFn(...args, { signal: controller.signal });
        onSuccess?.(result);
      } catch (err) {
        if ((err as any)?.code === "ERR_CANCELED") {
          console.log("Request canceled");
        } else {
          onError?.(err);
          console.error("Abortable submit error:", err);
        }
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
