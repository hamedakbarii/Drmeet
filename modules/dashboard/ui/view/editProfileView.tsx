import { EditProfileProvider } from "../context/editProfile";
import { EditProfileSection } from "../sections/editProfile";

export const EditProfileView = () => {
  return (
    <main className="flex items-center justify-center h-5/6 space-y-5">
      <EditProfileProvider>
        <EditProfileSection />
      </EditProfileProvider>
    </main>
  );
};
