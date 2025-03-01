import { Navbar } from "@/modules/doctors/ui/sections/navbarSection/navbar";
import { Metadata, ResolvingMetadata } from "next";

interface DoctorsLayoutProps {
  children: React.ReactNode;
}

// TODO: Add proper description
export async function generateMetadata(
  parent: ResolvingMetadata
): Promise<Metadata> {
  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: "دکتر میت - پزشکان",
    description: "لیست پزشکان",
    openGraph: {
      images: previousImages,
    },
    twitter: {
      images: previousImages,
    },
  };
}

const DoctorsLayout = ({ children }: DoctorsLayoutProps) => {
  return (
    <main className="space-y-1 pb-0 pt-20 w-full max-w-[1920px] mx-auto">
      <Navbar />
      {children}
    </main>
  );
};

export default DoctorsLayout;
