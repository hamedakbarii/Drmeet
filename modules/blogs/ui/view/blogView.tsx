import { IGetBlogByIdResponse } from "../../services/models/IGetBlogByIdResponse";
import { BlogSection } from "../sections/blog";

interface BlogViewProps {
  blog: IGetBlogByIdResponse;
}

export const BlogView = ({ blog }: BlogViewProps) => {
  return (
    <main>
      <BlogSection blog={blog} />
    </main>
  );
};
