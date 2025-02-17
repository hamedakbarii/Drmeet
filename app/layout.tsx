import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import localfont from "next/font/local";

import { ThemeProvider } from "@mui/material/styles";
import { theme } from "@/config/theme";

import "./globals.css";

const Vazirmatn_RegularFont = localfont({
  src: "../public/fonts/Vazirmatn-Regular.ttf",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={Vazirmatn_RegularFont.className}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>{children}</ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
