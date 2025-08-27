import { EditCenterProfileProvider } from "../context/editCenterProfile";
import { EditCenterProfileSection } from "../sections/editCenterProfile";

export const EditCenterProfileView = () => {
  return (
    <main className="flex items-center justify-center h-5/6 space-y-5">
      <EditCenterProfileProvider>
        <EditCenterProfileSection />
      </EditCenterProfileProvider>
    </main>
  );
};
