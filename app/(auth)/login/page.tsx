import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { LoginSection } from "@/modules/auth/sections/loginSection";

// TODO: Add MetaData
export async function generateMetadata(
  params: any,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  return {
    title: "دکتر میت - ورود",
    description: "ورود",
    applicationName: appName,
    openGraph: {
      images: previousImages,
    },
    twitter: {
      images: previousImages,
    },
  };
}

const LoginPage = () => {
  return <LoginSection />;
};

export default LoginPage;
