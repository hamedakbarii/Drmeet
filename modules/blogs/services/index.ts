import { customAxios, IResBase } from "@/config/interceptor";
import { IGetBlogByIdResponse } from "./models/IGetBlogByIdResponse";
import { IGetBlogsResponse } from "./models/IGetBlogsResponse";
import { IGetBlogsParams } from "./models/IGetBlogsParams";
import { AxiosRequestConfig } from "axios";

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

const getBlogById = async (id: number, config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetBlogByIdResponse>>(
      `blogs/GetBlog/${id}`,
      config
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOG_BY_ID", error);
  }
};

export { getBlogs, getBlogById };
