import { Metadata } from "next";

import { PatientDiseasesView } from "@/modules/dashboard/ui/view/patientDiseasesView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - سوابق پزشکی",
  description: "صفحه سوابق پزشکی بیمار",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const PatientDiseasesPage = () => {
  return <PatientDiseasesView />;
};

export default PatientDiseasesPage;
