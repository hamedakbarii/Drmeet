import { EditProfileProvider } from "../context/editProfile";
import { EditProfileSection } from "../sections/editProfile";

export const EditProfileView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0 space-y-5">
      <EditProfileProvider>
        <EditProfileSection />
      </EditProfileProvider>
    </main>
  );
};
