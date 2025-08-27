import { useEffect, useRef, useTransition } from "react";

export function useAbortableSubmit<T extends (...args: any[]) => Promise<any>>(
  asyncFn: T,
  onSuccess?: (result: Awaited<ReturnType<T>>) => void,
  onError?: (err: unknown) => void,
  onLoad?: (isPending: boolean) => void
) {
  const abortControllerRef = useRef<AbortController | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = async (...args: Parameters<T>) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    startTransition(async () => {
      try {
        const result = await asyncFn(...args);
        if (result && onSuccess) onSuccess(result);
      } catch (err) {
        if (onError) onError(err);
        else console.error("Abortable submit error:", err);
      }
    });
  };

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    onLoad?.(isPending);
  }, [isPending]);

  return { onSubmit, isPending };
}
