import { BlogsProvider } from "../context/blogs";
import { BlogsSection } from "../sections/blogs";

export const BlogsView = () => {
  return (
    <main className="flex items-center justify-center h-5/6 space-y-5">
      <BlogsProvider>
        <BlogsSection />
      </BlogsProvider>
    </main>
  );
};
