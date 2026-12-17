import { IPagination } from "@/constants/types";

export interface IGetCenterBlogsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id:number;
  title: string;
  summaryText: string;
  text: string;
  imagePath: string;
  author: IAuthor;
  tags: string;
  blogStatus?: string | number | null;
  createDate: string;
};

type IAuthor = {
  name: string;
  countOfBlog: number;
  imagePath: string | null;
};
