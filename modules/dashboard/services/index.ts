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
import { IGetAvailableServicesParams } from "./models/IGetAvailableServicesParams";
import { IGetAvailableServicesResponse } from "./models/IGetAvailableServicesResponse";
import { ICreateAvailableServicesBody } from "./models/ICreateAvailableServicesBody";
import { IEditAvailableServicesBody } from "./models/IEditAvailableServicesBody";
import { IGetAvailableServiceByIdResponse } from "./models/IGetAvailableServiceByIdResponse";
import { IEditCenterGeneralInfoBody } from "./models/IEditCenterGeneralInfoBody";
import { IEditCenterServicesBody } from "./models/IEditCenterServicesBody";
import { IEditCenterDepartmentsBody } from "./models/IEditCenterDepartmentsBody";
import { IEditCenterPictureBody } from "./models/IEditCenterPictureBody";
import { IEditCenterLocationBody } from "./models/IEditCenterLocationBody";
import { IGetDoctorTariffsResponse } from "./models/IGetDoctorTariffsResponse";
import { IGetDoctorTariffsByIdResponse } from "./models/IGetDoctorTariffsByIdResponse";
import { ICreateDoctorTariffBody } from "./models/ICreateDoctorTariffBody";
import { IEditDoctorTariffBody } from "./models/IEditDoctorTariffBody";
import { IGetDoctorTariffsParams } from "./models/IGetDoctorTariffsParams";
import { IGetInsurancesParams } from "./models/IGetInsurancesParams";
import { IGetInsurancesResponse } from "./models/IGetInsurancesResponse";
import { IGetInsuranceByIdResponse } from "./models/IGetInsuranceByIdResponse";
import { ICreateInsuranceBody } from "./models/ICreateInsuranceBody";
import { IEditInsuranceBody } from "./models/IEditInsuranceBody";
import { IEditCenterInsurancesBody } from "./models/IEditCenterInsurancesBody";
import { IEditCenterSupplementalInsurancesBody } from "./models/IEditCenterSupplementalInsurancesBody";
import { IGetExpertisesParams } from "./models/IGetExpertisesParams";
import { IGetExpertisesResponse } from "./models/IGetExpertisesResponse";
import { IGetExpertiseByIdResponse } from "./models/IGetExpertiseByIdResponse";
import { ICreateExpertiseBody } from "./models/ICreateExpertiseBody";
import { IEditExpertiseBody } from "./models/IEditExpertiseBody";
import { IGetCenterTypesResponse } from "@/common/services/models/IGetCenterTypesResponse";
import { IGetCenterTypesParams } from "./models/IGetCenterTypesParams";
import { IGetCenterTypeByIdResponse } from "./models/IGetCenterTypeByIdResponse";
import { ICreateCenterTypeBody } from "./models/ICreateCenterTypeBody";
import { IEditCenterTypeBody } from "./models/IEditCenterTypeBody";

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
  config?: AxiosRequestConfig<any>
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
  config?: AxiosRequestConfig<any>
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

const getAvailableServices = async (params: IGetAvailableServicesParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetAvailableServicesResponse>>(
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

const getAvailableServiceById = async (id: string) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetAvailableServiceByIdResponse>
    >(`ServicesAvailables/GetServicesAvailable/${id}`);

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_SERVICES_BY_ID", error);
  }
};

const createAvailableService = async (
  body: ICreateAvailableServicesBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "ServicesAvailables/CreateServicesAvailable",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_CENTER_SERVICES", error);
  }
};

const editAvailableService = async (
  body: IEditAvailableServicesBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "ServicesAvailables/EditServicesAvailable",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_SERVICES", error);
  }
};

const deleteAvailableService = async (
  id: string,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `ServicesAvailables/DeleteServicesAvailable/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_CENTER_SERVICES", error);
  }
};

const editCenterGeneralInfo = async (
  body: IEditCenterGeneralInfoBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/UpdateGeneral",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITTING_CENTER_GENERAL_INFO", error);
  }
};

const editCenterServices = async (
  body: IEditCenterServicesBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/UpdateServicesAvailable",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_UPDATING_CENTER_SERVICES", error);
  }
};

const editCenterInsurances = async (
  body: IEditCenterInsurancesBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/UpdateContractedBasicInsurances",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_INSURANCES", error);
  }
};

const editCenterSupplementalInsurances = async (
  body: IEditCenterSupplementalInsurancesBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/UpdateSupplementalInsurances",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_INSURANCES", error);
  }
};

const editCenterDepartments = async (
  body: IEditCenterDepartmentsBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/CreateCenterDepartment",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_DEPARTMENTS", error);
  }
};

const editCenterPicture = async (
  body: IEditCenterPictureBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/UpdatePicture",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_PICTURE", error);
  }
};

const editCenterLocation = async (
  body: IEditCenterLocationBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/EditLocationCenter",
      body,
      config
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_LOCATION", error);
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

const createDoctorTariff = async (
  body: ICreateDoctorTariffBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorTariffs/CreateDoctorTariff",
      body,
      {
        ...config,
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

const editDoctorTariff = async (
  body: IEditDoctorTariffBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorTariffs/EditDoctorTariff",
      body,
      {
        ...config,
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

const deleteDoctorTariff = async (
  id: string,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `DoctorTariffs/DeleteDoctorTariff/${id}`,
      {
        ...config,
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

const getInsurances = async (
  params: IGetInsurancesParams,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetInsurancesResponse>>(
      "Insurances/GetInsurances",
      {
        ...config,
        params,
      }
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_INSURANCES");
  }
};

const getInsuranceById = async (
  id: string,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetInsuranceByIdResponse>>(
      `Insurances/GetInsurance/${id}`,
      config
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_INSURANCE_BY_ID");
  }
};

const createInsurance = async (
  body: ICreateInsuranceBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Insurances/CreateInsurance",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_INSURANCE");
  }
};

const editInsurance = async (
  body: IEditInsuranceBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Insurances/EditInsurance",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_INSURANCE");
  }
};

const deleteInsurance = async (
  id: string,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `Insurances/DeleteInsurance/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_INSURANCE");
  }
};

const getExpertises = async (
  params: IGetExpertisesParams,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetExpertisesResponse>>(
      "Expertises/GetExpertises",
      { ...config, params }
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_EXPERTISES", error);
  }
};

const getExpertiseById = async (
  id: string,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetExpertiseByIdResponse>>(
      `Expertises/GetExpertise/${id}`,
      config
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_EXPERTISE_BY_ID", error);
  }
};

const createExpertise = async (
  body: ICreateExpertiseBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Expertises/CreateExpertise",
      body,
      config
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_EXPERTISE", error);
  }
};

const editExpertise = async (
  body: IEditExpertiseBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Expertises/EditExpertise",
      body,
      config
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_EXPERTISE", error);
  }
};

const deleteExpertise = async (
  id: string,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `Expertises/DeleteExpertise/${id}`,
      config
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_EXPERTISE", error);
  }
};

const getCenterTypes = async (
  params: IGetCenterTypesParams,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterTypesResponse>>(
      "CenterTypes/GetCenterTypes",
      { ...config, params }
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_TYPES", error);
  }
};

const getCenterTypeById = async (
  id: string,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterTypeByIdResponse>>(
      `CenterTypes/GetCenterType/${id}`,
      config
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_TYPE_BY_ID", error);
  }
};

const createCenterType = async (
  body: ICreateCenterTypeBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "CenterTypes/CreateCenterType",
      body,
      config
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_CENTER_TYPE", error);
  }
};

const editCenterType = async (
  body: IEditCenterTypeBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "CenterTypes/EditCenterType",
      body,
      config
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_TYPE", error);
  }
};

const deleteCenterType = async (
  id: string,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `CenterTypes/DeleteCenterType/${id}`,
      config
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_TYPE", error);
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
  getAvailableServices,
  getAvailableServiceById,
  createAvailableService,
  editAvailableService,
  deleteAvailableService,
  editCenterGeneralInfo,
  editCenterServices,
  editCenterInsurances,
  editCenterSupplementalInsurances,
  editCenterDepartments,
  editCenterPicture,
  editCenterLocation,
  getDoctorTariffs,
  getDoctorTariffsById,
  createDoctorTariff,
  editDoctorTariff,
  deleteDoctorTariff,
  getInsurances,
  getInsuranceById,
  createInsurance,
  editInsurance,
  deleteInsurance,
  getExpertises,
  getExpertiseById,
  createExpertise,
  editExpertise,
  deleteExpertise,
  getCenterTypes,
  getCenterTypeById,
  createCenterType,
  editCenterType,
  deleteCenterType,
};
