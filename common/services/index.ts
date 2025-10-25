import { customAxios, IResBase } from "@/config/interceptor";
import { IGetIranProvinceResponse } from "./models/IGetIranProvincesResponse";
import { IGetExpertisesResponse } from "./models/IGetExpertisesResponse";
import { IGetCenterParams } from "./models/IGetCenterParams";
import { IGetCenterResponse } from "./models/IGetCenterResponse";
import { IGetUserDetailResponse } from "./models/IGetUserDetailResponse";
import { IGetDoctorBlogsParams } from "./models/IGetDoctorBlogsParams";
import { IGetDoctorBlogsResponse } from "./models/IGetDoctorBlogsResponse";
import { IGetDoctorSlidersParams } from "./models/IGetDoctorSlidersParams";
import { IGetDoctorSlidersResponse } from "./models/IGetDoctorSlidersResponse";
import { IGetCenterTypeParams } from "./models/IGetCenterTypeParams";
import { IGetCenterTypesResponse } from "./models/IGetCenterTypesResponse";
import { IGetAppSettingsResponse } from "./models/IGetAppSettingsResponse";
import { AxiosRequestConfig } from "axios";
import { IGetAvailableServicesSelectListResponse } from "./models/IGetAvailableServicesSelectListResponse";
import { IUpdateDoctorRateBody } from "./models/IUpdateDoctorRateBody";
import { IGetCenterDoctorsParams } from "./models/IGetCenterDoctorsParams";
import { IGetCenterDoctorsResponse } from "./models/IGetCenterDoctorsResponse";
import { IGetAvailableServicesSelectListParams } from "./models/IGetAvailableServicesSelectListParams";
import { IGetCenterBlogsParams } from "./models/IGetCenterBlogsParams";
import { IGetCenterBlogsResponse } from "./models/IGetCenterBlogsResponse";
import { IGetPatientSelectListParams } from "./models/IGetPatientSelectListParams";
import { IGetPatientSelectListResponse } from "./models/IGetPatientSelectListResponse";

const getIranProvinces = async (config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetIranProvinceResponse[]>>(
      "Iran/province",
      config
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_IRAN_PROVINCES", error);
  }
};

const getExpertises = async (config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetExpertisesResponse[]>>(
      "Expertises/SelectList",
      config
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_EXPERTISES_LIST", error);
  }
};

const getCenters = async (
  params: IGetCenterParams,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterResponse>>("Center", {
      ...config,
      params,
    });

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTERS", error);
  }
};

const getUserDetail = async (config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetUserDetailResponse>>(
      "Account/GetDetailsUser",
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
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

const getCenterBlogs = async (params: IGetCenterBlogsParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterBlogsResponse>>(
      "blogs/GetBlogByCenterId",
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

const getCenterTypes = async (params: IGetCenterTypeParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterTypesResponse>>(
      "CenterTypes/GetCenterTypes",
      { params }
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_TYPES", error);
  }
};

const getAppSettings = async () => {
  try {
    const res = await customAxios.get<IResBase<IGetAppSettingsResponse>>(
      "SiteSetting"
    );

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_APP_SETTINGS", error);
  }
};

const getAvailableServicesSelectList = async (
  params: IGetAvailableServicesSelectListParams,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetAvailableServicesSelectListResponse>
    >("ServicesAvailables/GetServicesAvailablesSelectList", {
      ...config,
      params,
    });
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_AVAILABLE_SERVICES_SELECT_LIST", error);
  }
};

// TODO: Adjust this request and url
const updateDoctorRate = async (
  body: IUpdateDoctorRateBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>("/asd", body, {
      ...config,
      headers: {
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_UPDATING_DOCTOR'S_RATE");
  }
};

const getCenterDoctors = async (
  params: IGetCenterDoctorsParams,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterDoctorsResponse>>(
      `Center/GetCenterDoctor`,
      { ...config, params }
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_DOCTORS", error);
  }
};

// TODO: Adjust the url
const getPatientSelectList = async (
  params: IGetPatientSelectListParams,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetPatientSelectListResponse>>(
      "/example",
      {
        ...config,
        params,
      }
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_SELECT_LIST", error);
  }
};

export {
  getIranProvinces,
  getExpertises,
  getCenters,
  getUserDetail,
  getDoctorBlogs,
  getCenterBlogs,
  getDoctorSliders,
  getCenterTypes,
  getAppSettings,
  getAvailableServicesSelectList,
  updateDoctorRate,
  getCenterDoctors,
  getPatientSelectList,
};
