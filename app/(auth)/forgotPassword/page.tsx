import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { ForgotPasswordSection } from "@/modules/auth/sections/forgotPasswordSection";

// TODO: Add MetaData
export async function generateMetadata(
  params: any,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  return {
    title: "دکتر میت - فراموشی رمز عبور",
    description: "فراموشی رمز عبور",
    applicationName: appName,
    openGraph: {
      images: previousImages,
    },
    twitter: {
      images: previousImages,
    },
  };
}

const ForgotPasswordPage = () => {
  return <ForgotPasswordSection />;
};

export default ForgotPasswordPage;
