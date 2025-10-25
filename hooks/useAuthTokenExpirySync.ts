import { useEffect, useRef } from "react";

import { cookiesStorage } from "@/store/cookieStore";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

function parseExpireDate(expire: string | undefined | null): number | null {
  if (!expire) return null;
  const normalized = expire.replace(
    /(\.\d{3})\d+(Z|[+\-]\d{2}:\d{2})$/,
    "$1$2"
  );
  const t = Date.parse(normalized);
  return Number.isNaN(t) ? null : t;
}

export function useAuthTokenExpirySync({
  cookieName,
  localStorageKey,
  skewMs = 5000,
  clearIfCookieMissing = true,
}: {
  cookieName: string;
  localStorageKey: string;
  skewMs?: number;
  clearIfCookieMissing?: boolean;
}) {
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const timerRef = useRef<number | null>(null);

  const clearUserInfo = () => {
    try {
      dispatchUserInfo(null);
      const stored = localStorage.getItem(localStorageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        parsed.state.userInfo = null;
        localStorage.setItem(localStorageKey, JSON.stringify(parsed));
      }

      dispatchToken(null);
      dispatchWorkPlace(null);
      cookiesStorage.removeItem(cookieName);
    } catch (err) {
      console.warn("Failed to clear userInfo", err);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const schedule = async () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      const rawToken = await cookiesStorage.getItem(cookieName);
      if (!rawToken) {
        if (clearIfCookieMissing) clearUserInfo();
        return;
      }

      try {
        const parsed = JSON.parse(rawToken);
        const expireAt = parseExpireDate(parsed?.token?.expireDate);
        if (!expireAt) return; // no valid expiry → nothing to schedule

        const delay = Math.max(0, expireAt - skewMs - Date.now());
        if (delay === 0) {
          clearUserInfo();
          return;
        }

        timerRef.current = window.setTimeout(clearUserInfo, delay);
      } catch {
        clearUserInfo();
      }
    };

    schedule();

    const onFocus = () => schedule();
    const onVis = () => {
      if (document.visibilityState === "visible") schedule();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [cookieName, localStorageKey, skewMs, clearIfCookieMissing]);
}
