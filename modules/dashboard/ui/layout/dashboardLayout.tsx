import { NavSidebar } from "@/modules/dashboard/ui/sections/navSidebarSection/navSidebar";
import { DashboardHeader } from "../components/dashboardHeader";

interface ProfileLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = ({ children }: ProfileLayoutProps) => {
  return (
    <div className="flex items-start justify-start h-full">
      <NavSidebar />
      <main className="w-full h-full px-5 py-2 space-y-1">
        <DashboardHeader />
        {/* <DashboardContent /> */}
        {children}
      </main>
    </div>
  );
};
