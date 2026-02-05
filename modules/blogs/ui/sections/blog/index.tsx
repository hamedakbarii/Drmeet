import { ArticleSection } from "./articleSection";
import { Commnets } from "./components/commnets";

import { IGetBlogByIdResponse } from "@/modules/blogs/services/models/IGetBlogByIdResponse";

interface BlogSectionProps {
  blog: IGetBlogByIdResponse;
}

export const BlogSection = ({ blog }: BlogSectionProps) => {
  console.log(blog);
  return (
    <div className="p-4 w-full md:max-w-2xl xl:max-w-6xl mx-auto space-y-4">
      <ArticleSection blog={blog} />
      <hr className="text-gray-300" />
      <strong className="inline-block">دیدگاه شما</strong>
      <div className="space-y-4">
        <Commnets
          blogId={blog.id}
          headerTitle="نظر خود درباره مقاله را بنویسید"
          headerSubtitle="لطفاً میزان مفید بودن مقاله هم در نظر خود بنویسید"
        />
      </div>
    </div>
  );
};
