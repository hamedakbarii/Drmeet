import localfont from "next/font/local";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";

import { ToastProvider } from "@/components/providers/toastProvider";
import { CacheProvider } from "@/components/providers/cacheProvider";
import { AppStoreProvider } from "@/providers/storeProvider";

import { theme } from "@/config/theme";

import "./globals.css";

const vazir = localfont({
  src: "../public/fonts/Vazirmatn-Regular.ttf",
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
              <ThemeProvider theme={theme}>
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
