import { IPagination } from "@/constants/types";

export interface IGetBlogsByCenterResponse {
  list: ICenterBlogItem[];
  pagination: IPagination;
}

export interface ICenterBlogItem {
  id: number;
  viewCount?: number;
  title: string;
  imagePath: string | null;
  tags: string;
  status?: boolean;
  blogCategory?: { id: number; title: string } | string | null;
  blogStatus?: string | number | null;
  createDate: string;
  updateDate?: string;
}
