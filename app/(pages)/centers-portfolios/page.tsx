import CentersPortfoliosView from "@/modules/dashboard/ui/view/centersPortfoliosView";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "نمونه کار های مراکز",
  description: "صفحه نمونه کارهای مراکز",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const CentersPortfoliosPage = () => {
  return <CentersPortfoliosView />;
};

export default CentersPortfoliosPage;
