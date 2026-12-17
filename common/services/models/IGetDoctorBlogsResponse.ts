import { IPagination } from "@/constants/types";

export interface IGetDoctorBlogsResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  title: string;
  summaryText: string;
  text: string;
  imagePath: string;
  author: IAuthor;
  tags: string;
  blogStatus?: string | number | null;
  createDate: string;
}

interface IAuthor {
  name: string;
  countOfBlog: number;
  imagePath: string | null;
}
