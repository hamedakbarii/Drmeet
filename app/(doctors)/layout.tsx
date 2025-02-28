import { Metadata } from "next";

import { Navbar } from "@/modules/doctors/ui/doctorsSection/components/navbar";

interface DoctorsLayoutProps {
  children: React.ReactNode;
}

// TODO: Add proper description
export const metadata: Metadata = {
  title: "دکتر میت - پزشکان",
  description: "لیست پزشکان",
};

const DoctorsLayout = ({ children }: DoctorsLayoutProps) => {
  return (
    <main className="space-y-1 pb-0 pt-20 w-full max-w-[1920px] mx-auto">
      <Navbar />
      {children}
    </main>
  );
};

export default DoctorsLayout;
