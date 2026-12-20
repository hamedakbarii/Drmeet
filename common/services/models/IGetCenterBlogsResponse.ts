import { IPagination } from "@/constants/types";

export interface IGetCenterBlogsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: number;
  title: string;
  summaryText?: string;
  text?: string;
  imagePath: string | null;
  author?: IAuthor;
  tags?: string;
  blogStatus?: string | number | null;
  blogCategory?: { id: number; title: string } | string | null;
  viewCount?: number;
  status?: boolean;
  createDate: string;
  updateDate?: string;
};

type IAuthor = {
  name: string;
  countOfBlog: number;
  imagePath: string | null;
};
