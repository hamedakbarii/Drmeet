import { IGetAdminBlogsResponse } from "@/common/services/models/IGetAdminBlogsResponse";
import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";
import { IGetBlogsByCenterResponse } from "@/common/services/models/IGetBlogsByCenterResponse";
import { Dispatch, SetStateAction } from "react";

export type IBlogsListResponse =
  | IGetDoctorBlogsResponse
  | IGetAdminBlogsResponse
  | IGetBlogsByCenterResponse;
export type IBlogListItem = IBlogsListResponse["list"][number];

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  doctorBlogsList: IBlogsListResponse | null;
  selectedDoctorBlog: IBlogListItem | null;
};
type IActions = {
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedDoctorBlog: Dispatch<SetStateAction<IBlogListItem | null>>;
};
type IHandlers = {
  getBlogs: () => Promise<void>;
};
