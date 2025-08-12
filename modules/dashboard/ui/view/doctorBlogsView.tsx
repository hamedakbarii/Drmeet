import { DoctorBlogsProvider } from "../context/doctorBlogs";
import { DoctorBlogsSection } from "../sections/doctorBlogs";

export const DoctorBlogsView = () => {
  return (
    <main className="flex items-center justify-center h-11/12 space-y-5">
      <DoctorBlogsProvider>
        <DoctorBlogsSection />
      </DoctorBlogsProvider>
    </main>
  );
};
