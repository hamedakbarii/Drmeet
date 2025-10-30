import { IPagination } from "@/constants/types";

export interface IGetBlogCommentsResponse {
  list: IList[];
  pagination: IPagination;
}

type IList = {
  blogId: number;
  commentId: number;
  subject: string;
  text: string;
  createDate: string;
  authorName: string;
  picture: string | null;
  email: string | null;
  score: number;
};
