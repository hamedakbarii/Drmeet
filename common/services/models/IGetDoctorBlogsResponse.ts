import { IPagination } from "@/constants/types";

export interface IGetDoctorBlogsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  title: string;
  summaryText: string;
  text: string;
  imagePath: string;
  author: IAuthor;
  tags: string;
  createDate: string;
};

type IAuthor = {
  name: string;
  countOfBlog: number;
  imagePath: string | null;
};
