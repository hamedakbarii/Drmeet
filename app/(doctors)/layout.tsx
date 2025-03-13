import { Navbar } from "@/modules/doctors/ui/sections/navbarSection/navbar";

interface DoctorsLayoutProps {
  children: React.ReactNode;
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
