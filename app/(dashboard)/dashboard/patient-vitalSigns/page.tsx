import { Metadata } from "next";

import { PatientVitalSignsView } from "@/modules/dashboard/ui/view/patientVitalSignsView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - سوابق سلامت",
  description: "صفحه سوابق سلامت بیمار",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const PatientVitalSignsPage = () => {
  return <PatientVitalSignsView />;
};

export default PatientVitalSignsPage;
