import { Metadata } from "next";

import { HomeView } from "@/modules/home/ui/view/homeView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "سامانه نوبت دهی و مشاوره آنلاین دکترمیت",
  description:
    "سامانه مشاوره آنلاین،دکتر میت،دکترمیت،نوبت دهی آنلاین،نوبت دهی الکترونیک،نوبت دهی مطب،کلینیک،درمانگاه،مطب تخصصی،دندانپزشکی ،زیبایی،تصویربرداری،مشاوره الکترونیک",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const Page = () => {
  return <HomeView />;
};

export default Page;
