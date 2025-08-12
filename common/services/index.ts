import { customAxios, IResBase } from "@/config/interceptor";
import { IGetIranProvinceResponse } from "./models/IGetIranProvincesResponse";
import { IGetExpertisesResponse } from "./models/IGetExpertisesResponse";
import { IGetCenterParams } from "./models/IGetCenterParams";
import { IGetCenterResponse } from "./models/IGetCenterResponse";
import { IGetUserDetailParams } from "./models/IGetUserDetailParams";
import { IGetUserDetailResponse } from "./models/IGetUserDetailResponse";
import { IGetDoctorBlogsParams } from "./models/IGetDoctorBlogsParams";
import { IGetDoctorBlogsResponse } from "./models/IGetDoctorBlogsResponse";
import { IGetDoctorSlidersParams } from "./models/IGetDoctorSlidersParams";
import { IGetDoctorSlidersResponse } from "./models/IGetDoctorSlidersResponse";

const getIranProvinces = async () => {
  try {
    const res = await customAxios.get<IResBase<IGetIranProvinceResponse[]>>(
      "Iran/province"
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_IRAN_PROVINCES", error);
  }
};

const getExpertises = async () => {
  try {
    const res = await customAxios.get<IResBase<IGetExpertisesResponse[]>>(
      "Expertises/SelectList"
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_EXPERTISES_LIST", error);
  }
};

const getCenters = async (params: IGetCenterParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterResponse>>("Center", {
      params,
    });

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTERS", error);
  }
};

const getUserDetail = async (params: IGetUserDetailParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetUserDetailResponse>>(
      "Account/GetDetailsUser",
      { params }
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTERS", error);
  }
};

const getDoctorBlogs = async (params: IGetDoctorBlogsParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorBlogsResponse>>(
      "blogs/GetBlogByDoctorId",
      {
        params,
      }
    );

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_INDIVIDUAL_DOCTOR_BLOG");
  }
};

const getDoctorSliders = async (params: IGetDoctorSlidersParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorSlidersResponse>>(
      "Sliders/GetSlidersByDoctorId",
      {
        params,
      }
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_SLIDERS", error);
  }
};

export {
  getIranProvinces,
  getExpertises,
  getCenters,
  getUserDetail,
  getDoctorBlogs,
  getDoctorSliders,
};
