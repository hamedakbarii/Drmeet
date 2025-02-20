import { Metadata } from "next";
import localfont from "next/font/local";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";

import { theme } from "@/config/theme";

import "./globals.css";

const Vazirmatn_RegularFont = localfont({
  src: "../public/fonts/Vazirmatn-Regular.ttf",
});

export const metadata: Metadata = {
  title: "DrMeet",
  description: "currently developing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme}>
        <html lang="en">
          <body className={Vazirmatn_RegularFont.className}>{children}</body>
        </html>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
