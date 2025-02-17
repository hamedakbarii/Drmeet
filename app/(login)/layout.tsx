"use client";

import { theme } from "@/config/theme";

interface HomeLayoutProps {
  children: React.ReactNode;
}

const HomeLayout = ({ children }: HomeLayoutProps) => {
  return <div dir={theme.direction}>{children}</div>;
};

export default HomeLayout;
