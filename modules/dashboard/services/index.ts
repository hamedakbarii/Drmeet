import { customAxios, IResBase } from "@/config/interceptor";
import { IGetPatientReceptionRecordResponse } from "./models/IGetPatientReceptionRecordResponse";
import { IGetPatientReceptionRecordByReceptionIdParams } from "./models/IGetPatientReceptionRecordByReceptionIdParams";
import { IGetPatientReceptionRecordByReceptionIdResponse } from "./models/IGetPatientReceptionRecordByReceptionIdResponse";
import { IGetPatientReceptionRecordParams } from "./models/IGetPatientReceptionRecordParams";
import { IGetPatientReservedTimesParams } from "./models/IGetPatientReservedTimesParams";
import { IGetPatientReservedTimesResponse } from "./models/IGetPatientReservedTimesResponse";
import { IGetPatientMedicalFilesParams } from "./models/IGetPatientMedicalFilesParams";
import { IGetPatientMedicalFilesResponse } from "./models/IGetPatientMedicalFilesResponse";
import { IGetDoctorsShiftsResponse } from "./models/IGetDoctorsShiftsResponse";
import { IGetDoctorsShiftByShiftIdResponse } from "./models/IGetDoctorsShiftByShiftIdResponse";
import { ICreateDoctorShiftBody } from "./models/ICreateDoctorShiftBody";
import { IEditDoctorShiftBody } from "./models/IEditDoctorShiftBody";
import { IGetDoctorShiftsParams } from "./models/IGetDoctorShiftsParams";
import { AxiosRequestConfig } from "axios";
import { IAddBlogBody } from "./models/IAddBlogBody";
import { IEditBlogBody } from "./models/IEditBlogBody";
import { IAddSliderBody } from "./models/IAddSliderBody";
import { IEditSliderBody } from "./models/IEditSliderBody";
import { IGetDoctorTariffsParams } from "../../../common/services/models/IGetDoctorTariffsParams";
import { IGetDoctorTariffsResponse } from "../../../common/services/models/IGetDoctorTariffsResponse";
import { IGetCenterServicesParams } from "./models/IGetCenterServicesParams";
import { IGetCenterServicesResponse } from "./models/IGetCenterServicesResponse";
import { ICreateCenterServicesBody } from "./models/ICreateCenterServicesBody";
import { IEditCenterServicesBody } from "./models/IEditCenterServicesBody";
import { IGetCenterServiceByIdResponse } from "./models/IGetCenterServiceByIdResponse";

const getPatientReceptionRecord = async (
  params: IGetPatientReceptionRecordParams
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetPatientReceptionRecordResponse>
    >("patient/ReceptionRecord", {
      headers: {
        requiresAuth: true,
      },
      params,
    });

    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_RECEPTION_RECORDS", error);
  }
};

const getPatientReceptionRecordByReceptionId = async (
  params: IGetPatientReceptionRecordByReceptionIdParams
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetPatientReceptionRecordByReceptionIdResponse>
    >(`patient/ReceptionRecord/${params.receptionId}`, {
      headers: {
        requiresAuth: true,
      },
      params,
    });

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_RECEPTION_RECORD_BY_ID", error);
  }
};

const getPatientReservedTimes = async (
  params: IGetPatientReservedTimesParams
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetPatientReservedTimesResponse>
    >("patient/appointment", {
      headers: {
        requiresAuth: true,
      },
      params,
    });

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_RESERVED_TIMES", error);
  }
};

const getPatientMedicalFiles = async (
  params: IGetPatientMedicalFilesParams
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetPatientMedicalFilesResponse>
    >("patient/MedicalFile", {
      headers: {
        requiresAuth: true,
      },
      params,
    });

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_MEDICAL_FILES", error);
  }
};

const getDoctorsShifts = async (params: IGetDoctorShiftsParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorsShiftsResponse[]>>(
      "doctorshifts/GetShifts",
      {
        params,
      }
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS", error);
  }
};

const getDoctorsShiftByShiftId = async (id: number) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetDoctorsShiftByShiftIdResponse>
    >(`doctorshifts/GetShift/${id}`);

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_SHIFTS_BY_SHIFT_ID", error);
  }
};

const createDoctorShift = async (
  body: ICreateDoctorShiftBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "doctorshifts/CreateShift",
      body,
      {
        ...config,
        paramsSerializer: {
          indexes: null,
        },
        headers: {
          requiresAuth: true,
        },
      }
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error);
  }
};

const editDoctorShift = async (
  body: IEditDoctorShiftBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "doctorshifts/EditShift",
      body,
      {
        ...config,
        paramsSerializer: {
          indexes: null,
        },
        headers: {
          requiresAuth: true,
        },
      }
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error);
  }
};

const deleteDoctorShift = async (id: string) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `doctorshifts/DeleteShift/${id}`,
      {
        headers: {
          requiresAuth: true,
        },
      }
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error);
  }
};

const createBlog = async (body: IAddBlogBody) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "blogs/CreateBlog",
      body,
      {
        headers: {
          requiresAuth: true,
        },
      }
    );

    if (!res || !res.data) return;

    const { data } = res;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOG_BY_ID", error);
  }
};

const editBlog = async (body: IEditBlogBody) => {
  try {
    const res = await customAxios.post<IResBase<null>>("blogs/EditBlog", body, {
      headers: {
        requiresAuth: true,
      },
    });

    if (!res || !res.data) return;

    const { data } = res;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOG_BY_ID", error);
  }
};

const deleteBlog = async (id: string) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `blogs/DeleteBlog/${id}`,
      {
        headers: {
          requiresAuth: true,
        },
      }
    );

    if (!res || !res.data) return;

    const { data } = res;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOG_BY_ID", error);
  }
};

const createSlider = async (body: IAddSliderBody) => {
  try {
    const formData = new FormData();

    for (const key in body)
      formData.append(key, body[key as keyof IAddSliderBody]);

    const res = await customAxios.post<IResBase<null>>(
      "Sliders/CreateSlider",
      formData,
      {
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    const { data } = res;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_SLIDERS", error);
  }
};

const editSlider = async (body: IEditSliderBody) => {
  try {
    const formData = new FormData();

    for (const key in body)
      formData.append(key, body[key as keyof IEditSliderBody]);

    const res = await customAxios.post<IResBase<null>>(
      "Sliders/EditSlider",
      formData,
      {
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    const { data } = res;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_SLIDERS", error);
  }
};

const deleteSlider = async (id: string) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `Sliders/DeleteSlider/${id}`,
      {
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    const { data } = res;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_SLIDERS", error);
  }
};

const getCenterServices = async (params: IGetCenterServicesParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterServicesResponse>>(
      "ServicesAvailables/GetServicesAvailables",
      { params }
    );

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_SERVICES", error);
  }
};

const getCenterServiceById = async (id: string) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterServiceByIdResponse>>(
      `ServicesAvailables/GetServicesAvailables/${id}`
    );

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_SERVICES_BY_ID", error);
  }
};

const createCenterService = async (body: ICreateCenterServicesBody) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "ServicesAvailables/CreateServicesAvailable",
      body
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_CENTER_SERVICES", error);
  }
};

const editCenterService = async (body: IEditCenterServicesBody) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "ServicesAvailables/EditServicesAvailable",
      body
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_SERVICES", error);
  }
};

const deleteCenterService = async (id: string) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `ServicesAvailables/DeleteServicesAvailable/${id}`
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_CENTER_SERVICES", error);
  }
};

export {
  getPatientReceptionRecord,
  getPatientReceptionRecordByReceptionId,
  getPatientReservedTimes,
  getPatientMedicalFiles,
  getDoctorsShifts,
  getDoctorsShiftByShiftId,
  createDoctorShift,
  editDoctorShift,
  deleteDoctorShift,
  createBlog,
  editBlog,
  deleteBlog,
  createSlider,
  editSlider,
  deleteSlider,
  getCenterServices,
  getCenterServiceById,
  createCenterService,
  editCenterService,
  deleteCenterService,
};
