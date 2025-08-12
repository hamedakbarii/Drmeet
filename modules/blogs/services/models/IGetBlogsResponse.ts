import { IPagination } from "@/constants/types";

export interface IGetBlogsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  id: string;
  title: string;
  text: string;
  tags: string[];
  picture?: string;
  author: IAuthor;
  createDate: Date;
};


type IAuthor = {
  id: string;
  fullName: string;
  picture?: string;
};