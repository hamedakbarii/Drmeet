import { Metadata } from "next";
import localfont from "next/font/local";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";

import { ToastProvider } from "@/components/providers/toastProvider";
import { CacheProvider } from "@/components/providers/cacheProvider";

import { theme } from "@/config/theme";

import "./globals.css";

const vazir = localfont({
  src: "../public/fonts/Vazirmatn-Regular.ttf",
});

// TODO: Add proper description
export const metadata: Metadata = {
  title: "دکتر میت",
  description: "currently developing",
};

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
            <ThemeProvider theme={theme}>
              <ToastProvider />
              {children}
            </ThemeProvider>
          </CacheProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
