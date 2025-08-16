import { DoctorBlogsProvider } from "../context/doctorBlogs";
import { DoctorBlogsSection } from "../sections/doctorBlogs";

export const DoctorBlogsView = () => {
  return (
    <main className="flex items-center justify-center h-5/6 space-y-5">
      <DoctorBlogsProvider>
        <DoctorBlogsSection />
      </DoctorBlogsProvider>
    </main>
  );
};
