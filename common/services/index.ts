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
import { IGetDoctorTariffsParams } from "./models/IGetDoctorTariffsParams";
import { IGetDoctorTariffsResponse } from "./models/IGetDoctorTariffsResponse";
import { ICreateDoctorTariffBody } from "./models/ICreateDoctorTariffBody";
import { IEditDoctorTariffBody } from "./models/IEditDoctorTariffBody";
import { IGetDoctorTariffsByIdResponse } from "./models/IGetDoctorTariffsByIdResponse";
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

const getDoctorTariffs = async (params: IGetDoctorTariffsParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorTariffsResponse>>(
      "DoctorTariffs/GetDoctorTariffs",
      { params }
    );

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_TARIFFS", error);
  }
};

const getDoctorTariffsById = async (id: string) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorTariffsByIdResponse>>(
      `DoctorTariffs/GetDoctorTariff/${id}`
    );

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_TARIFFS", error);
  }
};

const createDoctorTariff = async (body: ICreateDoctorTariffBody) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorTariffs/CreateDoctorTariff",
      body,
      {
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_TARIFF", error);
  }
};

const editDoctorTariff = async (body: IEditDoctorTariffBody) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorTariffs/EditDoctorTariff",
      body,
      {
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_TARIFF", error);
  }
};

const deleteDoctorTariff = async (id: string) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `DoctorTariffs/DeleteDoctorTariff/${id}`,
      {
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_TARIFF", error);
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

const getAppSettings = async() => {
  try {
    const res = await customAxios.get<IResBase<IGetAppSettingsResponse>>("SiteSetting")

    if(!res || !res.data) return

    const {data} =res.data

    return data
  } catch (error) {
    console.log("ERROR_IN_GETTING_APP_SETTINGS",error)
  }
}

export {
  getIranProvinces,
  getExpertises,
  getCenters,
  getUserDetail,
  getDoctorBlogs,
  getDoctorSliders,
  getDoctorTariffs,
  getDoctorTariffsById,
  createDoctorTariff,
  editDoctorTariff,
  deleteDoctorTariff,
  getCenterTypes,
  getAppSettings
};
