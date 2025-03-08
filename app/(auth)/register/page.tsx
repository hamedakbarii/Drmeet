import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { RegisterSection } from "@/modules/auth/sections/registerSection";

// TODO: Add MetaData
export async function generateMetadata(
  params: any,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  return {
    title: "دکتر میت - ثبت نام",
    description: "ثبت نام",
    applicationName: appName,
    openGraph: {
      images: previousImages,
    },
    twitter: {
      images: previousImages,
    },
  };
}

const RegisterPage = () => {
  return <RegisterSection />;
};

export default RegisterPage;
