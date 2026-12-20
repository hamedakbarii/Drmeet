import { IPagination } from "@/constants/types";

export interface IGetAdminBlogsResponse {
  list: IAdminBlog[];
  pagination: IPagination;
}

export interface IAdminBlog {
  id: number;
  centerId: number;
  centerName: string;
  title: string;
  summaryText: string;
  text: string;
  imagePath: string | null;
  author: IAuthor;
  tags: string;
  blogCategory: string | { id: number; title: string } | null;
  blogStatus: string | number | null;
  createDate: string;
}

interface IAuthor {
  name: string;
  countOfBlog: number;
  imagePath: string | null;
}
