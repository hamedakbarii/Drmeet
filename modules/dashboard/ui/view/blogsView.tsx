import { BlogsProvider } from "../context/blogs";
import { BlogsSection } from "../sections/blogs";

export const BlogsView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <BlogsProvider>
        <BlogsSection />
      </BlogsProvider>
    </main>
  );
};
