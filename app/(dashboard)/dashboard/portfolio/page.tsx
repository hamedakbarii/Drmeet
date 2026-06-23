import PortfolioView from "@/modules/dashboard/ui/view/portfolioView";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "نمونه کار",
  description: "صفحه نمونه کار کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const PortfolioPage = () => {
  return <PortfolioView />;
};

export default PortfolioPage;
