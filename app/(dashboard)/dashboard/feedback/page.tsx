import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { getUserType } from "@/app/_actions/getUserType";

import { FeedbackView } from "@/modules/dashboard/ui/view/feedbackView";

import { User } from "@/constants/enums";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - نظرسنجی",
  description: "صفحه نظرسنجی پروفایل کاربر",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const FeedbackPage = async () => {
  const userType = await getUserType();

  if (!userType) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  if (userType !== User.Center)
    return (
      <p className="flex justify-center items-center w-full h-11/12">
        شما به این بخش دسترسی ندارید
      </p>
    );

  return <FeedbackView />;
};

export default FeedbackPage;
