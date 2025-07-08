import { Metadata } from "next";

import { EditProfileView } from "@/modules/dashboard/ui/view/editProfileView";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "پروفایل - ویرایش",
  description: "صفحه ویرایش پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const EditProfilePage = () => {
  return <EditProfileView />;
};

export default EditProfilePage;
