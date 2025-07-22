import localfont from "next/font/local";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

import { ToastProvider } from "@/common/providers/toastProvider";
import { CacheProvider } from "@/common/providers/cacheProvider";
import { AppStoreProvider } from "@/common/providers/storeProvider";
import { ThemeProvider } from "@/common/providers/themeProvider";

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
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <CacheProvider>
            <AppStoreProvider>
              <ThemeProvider>
                <ToastProvider />
                {children}
              </ThemeProvider>
            </AppStoreProvider>
          </CacheProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
