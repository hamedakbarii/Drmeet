import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";
import { Dispatch, SetStateAction } from "react";

export interface ICtxValue {
  states: IStates;
  actions: IActions;
  handlers: IHandlers;
}

type IStates = {
  isLoading: boolean;
  pageNumber: number;
  doctorBlogsList: IGetDoctorBlogsResponse | null;
  selectedDoctorBlog: IGetDoctorBlogsResponse["list"][number] | null;
};
type IActions = {
  setPageNumber: Dispatch<SetStateAction<number>>;
  setSelectedDoctorBlog: Dispatch<
    SetStateAction<IGetDoctorBlogsResponse["list"][number] | null>
  >;
};
type IHandlers = {
  getBlogs: () => Promise<void>;
};
