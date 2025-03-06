import { Metadata } from "next";

interface HomeLayoutProps {
  children: React.ReactNode;
}

// TODO: Add proper description
export const metadata: Metadata = {
  title: "دکتر میت",
  description: "currently developing",
  applicationName:"drMeet"
  // openGraph: {
  //   images: ["/images/logo.png"],
  // },
  // twitter: {
  //   images: ["/images/logo.png"],
  // },
};

const HomeLayout = ({ children }: HomeLayoutProps) => {
  return <main>{children}</main>;
};

export default HomeLayout;
