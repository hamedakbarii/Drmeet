import { Metadata } from "next";

import { HomeLayout } from "@/modules/home/ui/layout/homeLayout";
interface HomeLayoutProps {
  children: React.ReactNode;
}

// TODO: Add proper description
export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکترمیت",
  description: "currently developing",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const Layout = ({ children }: HomeLayoutProps) => {
  return <HomeLayout>{children}</HomeLayout>;
};

export default Layout;
