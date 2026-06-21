import { IPagination } from "@/constants/types";

export interface IGetBlogsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: number;
  title: string;
  text: string;
  summaryText: string;
  imagePath: string | null;
  author: IAuthor;
  tags: string | null;
  createDate: string;
};

type IAuthor = {
  name: string | null;
  countOfBlog: number;
  imagePath: string | null;
};
