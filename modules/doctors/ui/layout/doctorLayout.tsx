import { Navbar } from "../sections/navbarSection/navbar";

export const DoctorLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="space-y-1 pb-0 pt-20 w-full max-w-[1920px] mx-auto">
      <Navbar />
      {children}
    </main>
  );
};
