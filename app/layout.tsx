import localfont from "next/font/local";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import Script from "next/script";

import { ToastProvider } from "@/common/providers/toastProvider";
import { CacheProvider } from "@/common/providers/cacheProvider";
import { AppCookieStoreProvider } from "@/common/providers/cookieStoreProvider";
import { AppLocalStorageStoreProvider } from "@/common/providers/localStorageStoreProvider";
import { ThemeProvider } from "@/common/providers/themeProvider";
import { ConfirmProvider } from "@/common/ui/confirmUI";

import "./globals.css";

const vazir = localfont({
  src: "../public/fonts/Vazirmatn-Regular.ttf",
  preload: true,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="rtl">
      <body className={vazir.className}>
        <Script
          id="ckeditor-basepath"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.CKEDITOR_BASEPATH = '/ckeditor/';`,
          }}
        />

        <Script src="/ckeditor/ckeditor.js" strategy="beforeInteractive" />
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <CacheProvider>
            <AppCookieStoreProvider>
              <AppLocalStorageStoreProvider>
                <ThemeProvider>
                  <ConfirmProvider>
                    <ToastProvider />

                    {children}
                    {/* <SpeedInsights /> */}
                  </ConfirmProvider>
                </ThemeProvider>
              </AppLocalStorageStoreProvider>
            </AppCookieStoreProvider>
          </CacheProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
