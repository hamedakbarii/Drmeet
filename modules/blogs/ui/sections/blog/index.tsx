import { Commnets } from "@/modules/doctors/ui/components/commnets";
import { ArticleSection } from "./articleSection";

import { IGetBlogByIdResponse } from "@/modules/blogs/services/models/IGetBlogByIdResponse";

interface BlogSectionProps {
  blog: IGetBlogByIdResponse;
}

export const BlogSection = ({ blog }: BlogSectionProps) => {
  return (
    <div className="p-4 w-full md:max-w-2xl xl:max-w-6xl mx-auto space-y-4">
      <ArticleSection blog={blog} />
      <hr className="text-gray-300" />

      <div className="space-y-4">
        <strong className="inline-block">دیدگاه شما</strong>

        {/* TODO: Add blog Comments */}
        {/* <Commnets
          blog={""}
          headerTitle="نظر خود درباره مقاله را بنویسید"
          headerSubtitle="لطفاً میزان مفید بودن مقاله هم در نظر خود بنویسید"
        /> */}
      </div>
    </div>
  );
};
