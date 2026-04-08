// app/dashboard/center-banks/page.tsx
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getUserType } from "@/app/_actions/getUserType";
import { CenterBanksView } from "@/modules/dashboard/ui/view/centerBankView";
import { User } from "@/constants/enums";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "پروفایل - بانک‌های مراکز",
  description: "صفحه مدیریت بانک‌های مراکز",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const CenterBanksPage = async () => {
  const userType = await getUserType();
  
  if (!userType) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }
  
  if (userType !== User.Admin)
    return (
      <p className="flex justify-center items-center w-full h-11/12">
        شما به این بخش دسترسی ندارید
      </p>
    );
  
  return <CenterBanksView />;
};

export default CenterBanksPage;