import { Metadata } from "next";

import { HomeView } from "@/modules/home/ui/view/homeView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "سامانه نوبت دهی و مشاوره آنلاین دکترمیت",
  // description:
  //   "سامانه مشاوره آنلاین،دکتر میت،دکترمیت،نوبت دهی آنلاین،نوبت دهی الکترونیک،نوبت دهی مطب،کلینیک،درمانگاه،مطب تخصصی،دندانپزشکی ،زیبایی،تصویربرداری،مشاوره الکترونیک",
  description:
    "نوبت‌دهی آنلاین و مشاوره پزشکی از راه دور با دکترمیت. رزرو نوبت مطب، کلینیک و درمانگاه، مشاوره ویدیویی و تلفنی با پزشکان متخصص، در هر زمان و مکان.",
  applicationName: "drMeet",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: "دکترمیت",
    title: "سامانه نوبت دهی و مشاوره آنلاین دکترمیت",
    description:
      "نوبت‌دهی آنلاین و مشاوره پزشکی از راه دور با دکترمیت. رزرو نوبت مطب، کلینیک و درمانگاه، مشاوره ویدیویی و تلفنی با پزشکان متخصص.",
    images: [{ url: "/images/logo.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "سامانه نوبت دهی و مشاوره آنلاین دکترمیت",
    description: "نوبت‌دهی آنلاین و مشاوره پزشکی از راه دور با دکترمیت.",
    images: ["/images/logo.png"],
  },
  keywords: [
    "نوبت دهی آنلاین",
    "مشاوره آنلاین پزشکی",
    "دکترمیت",
    "رزرو نوبت پزشک",
    "مشاوره ویدیویی",
    "کلینیک آنلاین",
  ],
  alternates: {
    canonical: "/",
  },
};

const Page = () => {
  return <HomeView />;
};

export default Page;
