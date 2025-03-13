import { Metadata } from "next";

interface HomeLayoutProps {
  children: React.ReactNode;
}

// TODO: Add proper description
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "دکتر میت",
  description: "currently developing",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const HomeLayout = ({ children }: HomeLayoutProps) => {
  return <main>{children}</main>;
};

export default HomeLayout;
