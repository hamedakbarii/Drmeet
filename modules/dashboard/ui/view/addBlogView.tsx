import { DoctorBlogsProvider } from "../context/doctorBlogs";
import { AddBlogSection } from "../sections/doctorBlogs/addBlogSection";

export const AddBlogView = () => {
  return (
    <main className="h-11/12">
      <DoctorBlogsProvider>
        <AddBlogSection />
      </DoctorBlogsProvider>
    </main>
  );
};
