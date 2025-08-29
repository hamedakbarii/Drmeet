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
import { IGetDoctorTariffsParams } from "../../modules/dashboard/services/models/IGetDoctorTariffsParams";
import { IGetDoctorTariffsResponse } from "../../modules/dashboard/services/models/IGetDoctorTariffsResponse";
import { ICreateDoctorTariffBody } from "../../modules/dashboard/services/models/ICreateDoctorTariffBody";
import { IEditDoctorTariffBody } from "../../modules/dashboard/services/models/IEditDoctorTariffBody";
import { IGetDoctorTariffsByIdResponse } from "../../modules/dashboard/services/models/IGetDoctorTariffsByIdResponse";
import { IGetCenterTypeParams } from "./models/IGetCenterTypeParams";
import { IGetCenterTypesResponse } from "./models/IGetCenterTypesResponse";
import { IGetAppSettingsResponse } from "./models/IGetAppSettingsResponse";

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

const getUserDetail = async () => {
  try {
    const res = await customAxios.get<IResBase<IGetUserDetailResponse>>(
      "Account/GetDetailsUser",
      {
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

export {
  getIranProvinces,
  getExpertises,
  getCenters,
  getUserDetail,
  getDoctorBlogs,
  getDoctorSliders,
  getCenterTypes,
  getAppSettings,
};
