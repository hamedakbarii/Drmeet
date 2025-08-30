import { DoctorLayout } from "@/modules/doctors/ui/layout/doctorLayout";

interface DoctorsLayoutProps {
  children: React.ReactNode;
}

const DoctorsLayout = ({ children }: DoctorsLayoutProps) => {
  return <DoctorLayout>{children}</DoctorLayout>;
};

export default DoctorsLayout;
