import { customAxios, IResBase } from "@/config/interceptor";
import { IGetBlogByIdResponse } from "./models/IGetBlogByIdResponse";
import { IGetBlogsResponse } from "./models/IGetBlogsResponse";
import { IGetBlogsParams } from "./models/IGetBlogsParams";

const getBlogs = async (params: IGetBlogsParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetBlogsResponse>>(
      "blogs/GetBlogs",
      { params }
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOGS", error);
  }
};

const getBlogById = async (id: string) => {
  try {
    const res = await customAxios.get<IResBase<IGetBlogByIdResponse>>(
      `blogs/GetBlog/${id}`
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOG_BY_ID", error);
  }
};

export { getBlogs, getBlogById };
