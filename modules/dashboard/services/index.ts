import { config } from "./../../../middleware";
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
import { IEditCenterSupplementalInsurancesBody } from "./models/IEditCenterSupplementalInsurancesBody";
import { IGetExpertisesParams } from "./models/IGetExpertisesParams";
import { IGetExpertisesResponse } from "./models/IGetExpertisesResponse";
import { IGetExpertiseByIdResponse } from "./models/IGetExpertiseByIdResponse";
import { ICreateExpertiseBody } from "./models/ICreateExpertiseBody";
import { IEditExpertiseBody } from "./models/IEditExpertiseBody";
import { IGetCenterTypesParams } from "./models/IGetCenterTypesParams";
import { ICreateCenterTypeBody } from "./models/ICreateCenterTypeBody";
import { IEditCenterTypeBody } from "./models/IEditCenterTypeBody";
import { IGetIranProvincesResponse } from "./models/IGetIranProvincesResponse";
import { IGetIranProvincesParams } from "./models/IGetIranProvincesParams";
import { IGetIranProvinceByIdResponse } from "./models/IGetIranProvinceByIdResponse";
import { ICreateIranProvinceBody } from "./models/ICreateIranProvinceBody";
import { IEditIranProvinceBody } from "./models/IEditIranProvinceBody";
import { IEditIranCityBody } from "./models/IEditIranCityBody";
import { ICreateIranCityBody } from "./models/ICreateIranCityBody";
import { IGetIranCityByIdResponse } from "./models/IGetIranCityByIdResponse";
import { IGetIranCitiesResponse } from "./models/IGetIranCitiesResponse";
import { IGetIranCitiesParams } from "./models/IGetIranCitiesParams";
import { IEditPatientBody } from "./models/IEditPatientBody";
import { IAddDoctorToCenterBody } from "./models/IAddDoctorToCenterBody";
import { IToggleCenterDoctorStatusBody } from "./models/IToggleCenterDoctorStatusBody";
import { IGetCenterDepartmentsParams } from "./models/IGetCenterDepartmentsParams";
import { IGetCenterDepartmentsResponse } from "./models/IGetCenterDepartmentsResponse";
import { IGetCenterPicturesResponse } from "./models/IGetCenterPicturesResponse";
import { IGetCenterInsuranceContractsResponse } from "./models/IGetCenterInsuranceContractsResponse";
import { IGetCenterSupplementInsuranceContractsResponse } from "./models/IGetCenterSupplementInsuranceContractsResponse";
import { IGetCenterAvailableServicesResponse } from "./models/IGetCenterAvailableServicesResponse";
import { IGetCenterAvailableServicesParams } from "./models/IGetCenterAvailableServicesParams";
import { IGetCenterInsuranceContractsParams } from "./models/IGetCenterInsuranceContractsParams";
import { IGetCenterSupplementInsuranceContractsParams } from "./models/IGetCenterSupplementInsuranceContractsParams";
import { IToggleCenterDepartmentStatusBody } from "./models/IToggleCenterDepartmentStatusBody";
import { IGetCenterDoctorShiftsParams } from "./models/IGetCenterDoctorShiftsParams";
import { IGetCenterDoctorShiftsResponse } from "./models/IGetCenterDoctorShiftsResponse";
import { IToggleAvailableServiceBody } from "./models/IToggleAvailableServiceBody";
import { IGetDoctorAvailableServicesParams } from "./models/IGetDoctorAvailableServicesParams";
import { IGetDoctorAvailableServicesResponse } from "./models/IGetDoctorAvailableServicesResponse";
import { IUpdateDoctorAvailableServicesBody } from "./models/IGetDoctorAvailableServicesBody";
import { IToggleCenterDoctorServiceBody } from "./models/IToggleDoctorServiceBody";
import { IEditAvailableServicesBody } from "./models/IEditAvailableServicesBody";
import { IDeleteCenterDoctorFromDepartmentParams } from "./models/IDeleteCenterDoctorFromDepartmentParams";
import { IDeleteCenterDoctorParams } from "./models/IDeleteCenterDoctorParams";
import { IEditCenterBaseInsuranceBody } from "./models/IEditCenterBaseInsuranceBody";
import { IGetCenterPicturesParams } from "./models/IGetCenterPicturesParms";
import { IGetCenterGeneralInfosResponse } from "./models/IGetCenterGeneralInfosResponse";
import { IEditCenterDepartmentNameBody } from "./models/IEditCenterDepartmentNameBody";
import { IGetDoctorVisitInfoParams } from "./models/IGetDoctorVisitInfoParams";
import { IGetDoctorVisitInfoResponse } from "./models/IGetDoctorVisitInfoResponse";
import { IDeleteFeedbackBody } from "./models/IDeleteFeedbackBody";
import { ICreateFeedbackBody } from "./models/ICreateFeedbackBody";
import { IToggleFeedbackStatusBody } from "./models/IToggleFeedbackStatusBody";
import { IGetDoctorConsultationsResponse } from "./models/IGetDoctorConsultationsResponse";
import { IGetDoctorConsultationsParams } from "./models/IGetDoctorConsultationsParams";
import { IGetDoctorConsultationsByIdResponse } from "./models/IGetDoctorConsultationsByIdResponse";
import { ICreateDoctorConsultationBody } from "./models/ICreateDoctorConsultationBody";
import { IEditDoctorConsultationBody } from "./models/IEditDoctorConsultationBody";
import { IToggleDoctorConsulationBody } from "./models/IToggleDoctorConsulationBody";
import { IToggleBlogCommentStatusBody } from "./models/IToggleBlogCommentStatusBody";
import { IToggleCenterInsuranceStatusBody } from "./models/IToggleCenterInsuranceStatusBody";
import { ICreateMedicalFileBody } from "./models/ICreateMedicalFileBody";
import { IDeleteMedicalFileParams } from "./models/IDeleteMedicalFileParams";
import { IGetCenterActivityTypesResponse } from "./models/IGetCenterActivityTypesResponse";
import { IGetCenterActivityTypeByIdResponse } from "./models/IGetCenterActivityTypeByIdResponse";
import { IGetPatientDiseasesParams } from "./models/IGetPatientDiseasesParams";
import { IGetPatientDiseasesResponse } from "./models/IGetPatientDiseasesResponse";
import { IGetPatientVitalSignsParams } from "./models/IGetPatientVitalSignsParams";
import { IGetPatientVitalSignsResponse } from "./models/IGetPatientVitalSignsResponse";
import { IGetPatientAllergiesResponse } from "./models/IGetPatientAllergiesResponse";
import { IGetPatientAllergiesParams } from "./models/IGetPatientAllergiesParams";
import { IGetPatientGeneralInfosResponse } from "./models/IGetPatientGeneralInfosResponse";
import { IGetLayoutItemsListParams } from "./models/IGetLayoutItemsListParams";
import { IGetLayoutItemsListResponse } from "./models/IGetLayoutItemsListResponse";
import { IGetLayoutItemsParams } from "./models/IGetLayoutItemsParams";
import { IGetLayoutItemsResponse } from "./models/IGetLayoutItemsResponse";
import { ICreateLayoutItemsBody } from "./models/ICreateLayoutItemsBody";
import { IEditLayoutItemsBody } from "./models/IEditLayoutItemsBody";
import { IGetCenterSettingsParams } from "./models/IGetCenterSettingsParams";
import { IGetCenterSettingsResponse } from "./models/IGetCenterSettingsResponse";
import { IEditCenterSettingsBody } from "./models/IEditCenterSettingsBody";
import { IEditAppSettingBody } from "./models/IEditAppSettingBody";
import { IGetCenterAppointmentsParams } from "./models/IGetCenterAppointmentsParams";
import { IGetCenterAppointmentsResponse } from "./models/IGetCenterAppointmentsResponse";
import { ICancelCenterAppointmentParams } from "./models/ICancelCenterAppointmentParams";
import { IGetFeedBackParams } from "./models/IGetFeedBackParams";
import { IGetFeedBackResponse } from "./models/IGetFeedBackResponse";
import { IDeleteQABody } from "./models/IDeleteQABody";
import { IToggleQAStatusBody } from "./models/IToggleQAStatusBody";
import { ICreateQABody } from "./models/ICreateQABody";
import { IGetQAParams } from "./models/IGetQAParams";
import { IGetQAResponse } from "./models/IGetQAResponse";
import { IGetToggleCenterStatusBody } from "./models/IGetToggleCenterStatusBody";
import { IToggleDoctorTariffBody } from "./models/IToggleDoctorTariffBody";
import { IGetGalleryImageTypesResponse } from "./models/IGetGalleryImageTypesResponse";
import { IGetLicensesParams } from "./models/IGetLicensesParams";
import { IGetLicensesResponse } from "./models/IGetLicensesResponse";
import { IGetLicenseByIdResponse } from "./models/IGetLicenseByIdResponse";
import { IGetLicenseByCenterIdParams } from "./models/IGetLicenseByCenterIdParams";
import { ICreateLicenseBody } from "./models/ICreateLicenseBody";
import { IEditLicenseBody } from "./models/IEditLicenseBody";
import { IGetLicenseByCenterIdResponse } from "./models/IGetLicenseByCenterIdResponse";
import { IUpdateCenterLicenseBody } from "./models/IUpdateCenterLicenseBody";
import { IGetConsultationRequestsResponse } from "./models/IGetConsultationRequestsResponse";
import { IGetConsultationRequestsParams } from "./models/IGetConsultationRequestsParams";
import { IGetConsultationRequestByIdResponse } from "./models/IGetConsultationRequestByIdResponse";
import { IEditConsultationRequestBody } from "./models/IEditConsultationRequestBody";
import { IDeleteCenterPictureBody } from "./models/IDeleteCenterPictureBody";
import { IAddCenterPictureBody } from "./models/IAddCenterPictureBody";
import { IDeleteCenterDoctorServiceBody } from "./models/IDeleteCenterDoctorServiceBody";
import {
  ICreateBankAccountRequest,
  IDeleteBankAccountRequest,
  IUpdateBankAccountRequest,
  IUpdateBankAccountStatus,
} from "./models/IBankAcountCenter";
import { IUpdateQABody } from "./models/IUpdateQABody";
import { getLoggedInUser } from "@/lib/getLoggedInUser";
import { IAddCenter } from "./models/IAddCenter";

// TODO: Spread default config?.headers
const getPatientReceptionRecord = async (
  params: IGetPatientReceptionRecordParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetPatientReceptionRecordResponse>
    >("patient/ReceptionRecord", {
      ...config,
      headers: {
        ...config?.headers,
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
  params: IGetPatientReceptionRecordByReceptionIdParams,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetPatientReceptionRecordByReceptionIdResponse>
    >(`patient/ReceptionRecordByReception`, {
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
  params: IGetPatientReservedTimesParams,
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
  params: IGetPatientMedicalFilesParams,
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
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_MEDICAL_FILES", error);
  }
};

const editPatientProfile = async (
  body: IEditPatientBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "patient/EditPatient",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_PATIENT_PROFILE", error);
  }
};

const getDoctorsShifts = async (params: IGetDoctorShiftsParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorsShiftsResponse[]>>(
      "doctorshifts/GetShifts",
      {
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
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
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "doctorshifts/CreateShift",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error);
  }
};

const editDoctorShift = async (
  body: IEditDoctorShiftBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "doctorshifts/EditShift",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error);
  }
};

const deleteDoctorShift = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `doctorshifts/DeleteShift/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error);
  }
};

const createBlog = async (
  body: IAddBlogBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "blogs/CreateBlog",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_BLOG", error);
    throw error;
  }
};

const editBlog = async (
  body: IEditBlogBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>("blogs/EditBlog", body, {
      ...config,
      headers: {
        requiresAuth: true,
      },
    });

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOG_BY_ID", error);
  }
};

const createBlogCategory = async (
  name: string,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      `blogs/category/${encodeURIComponent(name)}`,
      undefined,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_BLOG_CATEGORY", error);
    throw error;
  }
};

const getBlogCategories = async (config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<any>>("blogs/category", {
      ...config,
      headers: {
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    const payload = res.data?.data ?? res.data;
    const raw = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.list)
        ? payload.list
        : Array.isArray(payload?.items)
          ? payload.items
          : [];

    return raw
      .map((item: any) => ({
        id: Number(item?.id ?? item?.value ?? 0),
        name: String(item?.name ?? item?.title ?? item?.label ?? ""),
      }))
      .filter((item: { id: number; name: string }) => item.id && item.name);
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOG_CATEGORIES", error);
  }
};


const deleteBlogCategory = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `blogs/category/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );

    if (!res || !res.data) return;
    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_BLOG_CATEGORY", error);
    throw error;
  }
};

const changeAdminBlogStatus = async (
  blogId: number,
  status: string | number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.put<IResBase<null>>(
      `blogs/admin/change_status/${blogId}`,
      { blogStatus: status, status },
      {
        ...config,
        params: { ...config?.params, status, blogStatus: status },
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CHANGING_ADMIN_BLOG_STATUS", error);
  }
};

const deleteBlog = async (id: number) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `blogs/DeleteBlog/${id}`,
      {
        headers: {
          requiresAuth: true,
        },
      },
    );

    if (!res || !res.data) return;

    const { data } = res;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOG_BY_ID", error);
  }
};

const createSlider = async (
  body: IAddSliderBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Sliders/CreateSlider",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_SLIDER", error);
  }
};

const editSlider = async (
  body: IEditSliderBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Sliders/EditSlider",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res;

    return data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_SLIDER", error);
  }
};

const deleteSlider = async (id: number, config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `Sliders/DeleteSlider/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_SLIDERS", error);
  }
};

const getAvailableServices = async (
  params: IGetAvailableServicesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetAvailableServicesResponse>>(
      "ServicesAvailables/GetServicesAvailables",
      { ...config, params },
    );

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_SERVICES", error);
  }
};

const getAvailableServiceById = async (id: number) => {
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
  config?: AxiosRequestConfig<any>,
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
      },
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_CENTER_SERVICES", error);
  }
};

const editAvailableService = async (
  body: IEditAvailableServicesBody,
  config?: AxiosRequestConfig<any>,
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
      },
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_SERVICES", error);
  }
};

const deleteAvailableService = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `ServicesAvailables/DeleteServicesAvailable/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );

    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_CENTER_SERVICES", error);
  }
};

const deleteService = async (
  body: IToggleAvailableServiceBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/DeleteServicesAvailable",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

const editCenterGeneralInfo = async (
  body: IEditCenterGeneralInfoBody,
  config?: AxiosRequestConfig<any>,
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
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITTING_CENTER_GENERAL_INFO", error);
  }
};

const editCenterServices = async (
  body: IEditCenterServicesBody,
  config?: AxiosRequestConfig<any>,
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
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_UPDATING_CENTER_SERVICES", error);
  }
};

const editCenterBaseInsurance = async (
  body: IEditCenterBaseInsuranceBody,
  config?: AxiosRequestConfig<any>,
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
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_INSURANCES", error);
  }
};

const editCenterSupplementalInsurances = async (
  body: IEditCenterSupplementalInsurancesBody,
  config?: AxiosRequestConfig<any>,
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
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_INSURANCES", error);
  }
};

const editCenterDepartments = async (
  body: IEditCenterDepartmentsBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Dapartmant/CreateCenterDepartment",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_DEPARTMENTS", error);
  }
};

const editCenterDepartmentName = async (
  body: IEditCenterDepartmentNameBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Dapartmant/UpdateCenterDepartmentName",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_DEPARTMENTS", error);
  }
};

const addCenterPicture = async (
  body: IAddCenterPictureBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/AddPicture",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_ADDING_CENTER_PICTURE", error);
  }
};

const editCenterPicture = async (
  body: IEditCenterPictureBody,
  config?: AxiosRequestConfig<any>,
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
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_PICTURE", error);
  }
};

const deleteCenterPicture = async (
  body: IDeleteCenterPictureBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/DeletePicture",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_CENTER_PICTURE", error);
  }
};

const editCenterLocation = async (
  body: IEditCenterLocationBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/EditLocationCenter",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_LOCATION", error);
  }
};

const getDoctorTariffs = async (
  params: IGetDoctorTariffsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorTariffsResponse>>(
      "DoctorTariffs/GetDoctorTariffs",
      { ...config, params },
    );

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_TARIFFS", error);
  }
};

const getDoctorTariffsById = async (id: number) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorTariffsByIdResponse>>(
      `DoctorTariffs/GetDoctorTariff/${id}`,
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
  config?: AxiosRequestConfig<any>,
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
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_TARIFF", error);
  }
};

const editDoctorTariff = async (
  body: IEditDoctorTariffBody,
  config?: AxiosRequestConfig<any>,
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
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_TARIFF", error);
  }
};

const deleteDoctorTariff = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `DoctorTariffs/DeleteDoctorTariff/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_TARIFF", error);
  }
};

const getInsurances = async (
  params: IGetInsurancesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetInsurancesResponse>>(
      "Insurances/GetInsurances",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_INSURANCES");
  }
};

const getInsuranceById = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetInsuranceByIdResponse>>(
      `Insurances/GetInsurance/${id}`,
      config,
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
  config?: AxiosRequestConfig<any>,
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
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_INSURANCE");
  }
};

const editInsurance = async (
  body: IEditInsuranceBody,
  config?: AxiosRequestConfig<any>,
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
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_INSURANCE");
  }
};

const deleteInsurance = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `Insurances/DeleteInsurance/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_INSURANCE");
  }
};

const toggleInsuranceStatus = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<null>>(
      `Insurances/InsuranceToggle/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_TOGGLING_INSURANCE_STATUS");
  }
};

const toggleCenterInsuranceStatus = async (
  body: IToggleCenterInsuranceStatusBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      `Center/Update/ToggleCenterInsurances`,
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_TOGGLING_INSURANCE_STATUS");
  }
};

const getExpertises = async (
  params: IGetExpertisesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetExpertisesResponse>>(
      "Expertises/GetExpertises",
      { ...config, params },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_EXPERTISES", error);
  }
};

const getExpertiseById = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetExpertiseByIdResponse>>(
      `Expertises/GetExpertise/${id}`,
      config,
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
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Expertises/CreateExpertise",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_EXPERTISE", error);
  }
};

const editExpertise = async (
  body: IEditExpertiseBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Expertises/EditExpertise",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_EXPERTISE", error);
  }
};

const deleteExpertise = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `Expertises/DeleteExpertise/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_EXPERTISE", error);
  }
};

const getCenterTypes = async (
  params: IGetCenterTypesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetCenterActivityTypesResponse>
    >("CenterTypes/GetCenterTypes", { ...config, params });
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_TYPES", error);
  }
};

const getCenterTypeById = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetCenterActivityTypeByIdResponse>
    >(`CenterTypes/GetCenterType/${id}`, config);
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_TYPE_BY_ID", error);
  }
};

const createCenterType = async (
  body: ICreateCenterTypeBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "CenterTypes/CreateCenterType",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_CENTER_TYPE", error);
  }
};

const editCenterType = async (
  body: IEditCenterTypeBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "CenterTypes/EditCenterType",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_TYPE", error);
  }
};

const deleteCenterType = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `CenterTypes/DeleteCenterType/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_CENTER_TYPE", error);
  }
};

const getIranProvinces = async (
  params: IGetIranProvincesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetIranProvincesResponse>>(
      "IranProvinces/GetIranProvinces",
      { ...config, params },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_IRAN_PROVINCES", error);
  }
};

const getIranProvinceById = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetIranProvinceByIdResponse>>(
      `IranProvinces/GetIranProvince/${id}`,
      config,
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_IRAN_PROVINCE_BY_ID", error);
  }
};

const createIranProvince = async (
  body: ICreateIranProvinceBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "IranProvinces/CreateIranProvince",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_IRAN_PROVINCE", error);
  }
};

const editIranProvince = async (
  body: IEditIranProvinceBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "IranProvinces/EditIranProvince",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_IRAN_PROVINCE", error);
  }
};

const deleteIranProvince = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `IranProvinces/DeleteIranProvince/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_IRAN_PROVINCE", error);
  }
};

const getIranCities = async (
  params: IGetIranCitiesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetIranCitiesResponse>>(
      "IranCity/GetIranCitys",
      { ...config, params },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_IRAN_CITIES", error);
  }
};

const getIranCityById = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetIranCityByIdResponse>>(
      `IranCity/GetIranCity/${id}`,
      config,
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_IRAN_CITY_BY_ID", error);
  }
};

const createIranCity = async (
  body: ICreateIranCityBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "IranCity/CreateIranCity",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_IRAN_CITY", error);
  }
};

const editIranCity = async (
  body: IEditIranCityBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "IranCity/EditIranCity",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_IRAN_CITY", error);
  }
};

const deleteIranCity = async (id: number, config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `IranCity/DeleteIranCity/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_IRAN_CITY", error);
  }
};

const addDoctorToCenter = async (
  body: IAddDoctorToCenterBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Dapartmant/AddDoctorCenterDepartmant",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_ASSIGNING_DOCTOR_TO_CENTER", error);
  }
};

const toggleCenterDoctorStatus = async (
  body: IToggleCenterDoctorStatusBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Dapartmant/ToggleStatusDoctorCenter",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_TOGGLING_CENTER_DOCTOR_STATUS", error);
  }
};

const deleteCenterDoctorFromDepartment = async (
  params: IDeleteCenterDoctorFromDepartmentParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Dapartmant/DeleteDoctorCenterDepartmant",
      undefined,
      {
        ...config,
        params,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_TARIFF", error);
  }
};

const deleteCenterDoctor = async (
  params: IDeleteCenterDoctorParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Dapartmant/DeleteDoctorCenter",
      undefined,
      {
        ...config,
        params,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_DOCTOR_TARIFF", error);
  }
};

const getCenterDepartments = async (
  params: IGetCenterDepartmentsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterDepartmentsResponse>>(
      "Center/Dapartmant/GetDepartmant",
      {
        ...config,
        params,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETING_CENTER_DEPARTMENTS", error);
  }
};

const getCenterPictures = async (
  params: IGetCenterPicturesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterPicturesResponse>>(
      "Account/Center/GetCenterDetailsPicture",
      { ...config, params, headers: { requiresAuth: true } },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_PICTURES", error);
  }
};

const getCenterInsuranceContracts = async (
  params: IGetCenterInsuranceContractsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetCenterInsuranceContractsResponse>
    >("Account/Center/GetCenterDetailsContractedBasicInsurances", {
      ...config,
      params,
      headers: { requiresAuth: true },
    });
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_PICTURES", error);
  }
};

const getCenterSupplementInsuranceContracts = async (
  params: IGetCenterSupplementInsuranceContractsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetCenterSupplementInsuranceContractsResponse>
    >("Account/Center/GetCenterDetailsContractedSupplementalInsurances", {
      ...config,
      params,
      headers: { requiresAuth: true },
    });
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_PICTURES", error);
  }
};

const getCenterAvailableServices = async (
  params: IGetCenterAvailableServicesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetCenterAvailableServicesResponse>
    >("Account/Center/GetCenterDetailsServicesAvailable", {
      ...config,
      params,
      headers: { requiresAuth: true },
    });
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_PICTURES", error);
  }
};

const toggleCenterDepartmentStatus = async (
  body: IToggleCenterDepartmentStatusBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Dapartmant/ToggleCenterDepartment",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_TOGGLING_CENTER_DEPARTMENT_STATUS", error);
  }
};

const getCenterDoctorShifts = async (
  params: IGetCenterDoctorShiftsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterDoctorShiftsResponse>>(
      "doctorshifts/GetCenterShifts",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_DOCTOR_SHIFTS", error);
  }
};

const toggleAvailabeService = async (
  body: IToggleAvailableServiceBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/ToggleServicesAvailable",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_DOCTOR_SHIFTS", error);
  }
};

const getDoctorAvailableServices = async (
  params: IGetDoctorAvailableServicesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetDoctorAvailableServicesResponse>
    >("ServicesAvailables/GetDoctorServicesAvailables", {
      ...config,
      params,
      headers: {
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_SERVICES", error);
  }
};

const updateDoctorAvailableServices = async (
  body: IUpdateDoctorAvailableServicesBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/UpdateDoctorServicesAvailable",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_SERVICES", error);
  }
};

const toggleCenterDoctorService = async (
  body: IToggleCenterDoctorServiceBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/ToggleDoctorServicesAvailable",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_SERVICES", error);
  }
};

const getCenterGeneralInfos = async (config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterGeneralInfosResponse>>(
      "Account/GetCenterGeneralDetailsUser",
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_GENERAL_INFOS", error);
  }
};
const getPatientGeneralInfos = async (config: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetPatientGeneralInfosResponse>
    >("Account/GetPatientGeneralDetailsUser", {
      ...config,
      headers: {
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_GENERAL_INFOS", error);
  }
};

const getDoctorVisitInfo = async (
  params: IGetDoctorVisitInfoParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorVisitInfoResponse>>(
      "DoctorReserveTimes/GetDoctorVisitInfo",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_VISIT_INFO", error);
  }
};

const getDoctorConsulations = async (
  params: IGetDoctorConsultationsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetDoctorConsultationsResponse>
    >("DoctorOnlineConsultations/GetDoctorOnlineConsultations", {
      ...config,
      params,
      headers: {
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_CONSULTATIONS", error);
  }
};

const getDoctorConsulationById = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetDoctorConsultationsByIdResponse>
    >(`DoctorOnlineConsultations/GetDoctorOnlineConsultation/${id}`, {
      ...config,
      headers: {
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_CONSULTATION_BY_ID", error);
  }
};

const createDoctorConsultation = async (
  body: ICreateDoctorConsultationBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorOnlineConsultations/CreateDoctorOnlineConsultation",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_CONSULTATION_BY_ID", error);
  }
};

const editDoctorConsultation = async (
  body: IEditDoctorConsultationBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorOnlineConsultations/EditDoctorOnlineConsultation",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_CONSULTATION_BY_ID", error);
  }
};

const deleteDoctorConsultation = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `DoctorOnlineConsultations/DeleteDoctorOnlineConsultation/${id}`,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_CONSULTATION_BY_ID", error);
  }
};

const toggleDoctorConsulation = async (
  body: IToggleDoctorConsulationBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorOnlineConsultations/ToggleDoctorOnlineConsultation",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_CONSULTATION_BY_ID", error);
  }
};

const toggleBlogCommentStatus = async (
  body: IToggleBlogCommentStatusBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "BlogsComment/UpdateStatusCommentBlog",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_BLOG_COMMENT", error);
  }
};

const getFeedBack = async (
  params: IGetFeedBackParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetFeedBackResponse>>(
      "Center/Feedback",
      {
        ...config,
        params,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_FEEDBACK", error);
  }
};

const createFeedback = async (
  body: ICreateFeedbackBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Feedback",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_FEEDBACK", error);
  }
};

const toggleFeedbackStatus = async (
  body: IToggleFeedbackStatusBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.put<IResBase<null>>(
      "Center/Feedback",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_TOGGLING_FEEDBACK_STATUS", error);
  }
};

const deleteFeedback = async (
  body: IDeleteFeedbackBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>("Center/Feedback", {
      ...config,
      data: body,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_FEEDBACK", error);
  }
};

const getQA = async (
  params: IGetQAParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetQAResponse>>(
      "Center/CenterQuestionAnwsers/GetAll",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_QA", error);
  }
};

const createQA = async (
  body: ICreateQABody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/CenterQuestionAnwsers/Create",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_QA", error);
  }
};

const updateQA = async (
  body: IUpdateQABody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/CenterQuestionAnwsers/update",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_QA", error);
  }
};

const toggleQAStatus = async (
  body: IToggleQAStatusBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/CenterQuestionAnwsers/UpdateStatus",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_TOGGLING_QA_STATUS", error);
  }
};

const deleteQA = async (
  body: IDeleteQABody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/CenterQuestionAnwsers/Delete",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_QA", error);
  }
};

const createMedicalFile = async (
  body: ICreateMedicalFileBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "patient/CreateMedicalFile",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_MEDICAL_FILE", error);
  }
};

const deleteMedicalFile = async (
  params: IDeleteMedicalFileParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      "patient/DeleteMedicalFile",
      {
        ...config,
        params,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_MEDICAL_FILE", error);
  }
};

const getPatientDiseases = async (
  params: IGetPatientDiseasesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetPatientDiseasesResponse>>(
      "patient/PatientDisease",
      {
        ...config,
        params,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_DISEASES", error);
  }
};

const getPatientVitalSigns = async (
  params: IGetPatientVitalSignsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetPatientVitalSignsResponse>>(
      "patient/PatientVitalSigns",
      {
        ...config,
        params,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_DISEASES", error);
  }
};

const getPatientAllergies = async (
  params: IGetPatientAllergiesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetPatientAllergiesResponse>>(
      "patient/PatientAllergies",
      {
        ...config,
        params,
        headers: {
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_DISEASES", error);
  }
};

const getLayoutItems = async (
  params: IGetLayoutItemsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetLayoutItemsResponse>>(
      "LayoutItems/GetLayoutItems",
      {
        ...config,
        params,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_LAYOUT_ITEMS", error);
  }
};

const createLayoutItems = async (
  body: ICreateLayoutItemsBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "LayoutItems/CreateLayoutItem",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CRAETING_LAYOUT_ITEM", error);
  }
};

const editLayoutItems = async (
  body: IEditLayoutItemsBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "LayoutItems/EditLayoutItem",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log(`ERROR_IN_EDITING_LAYOUT_ITEM_(Id = ${body.id})`, error);
  }
};

const deleteLayoutItems = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `LayoutItems/DeleteLayoutItem/${id}`,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log(`ERROR_IN_DELETING_LAYOUT_ITEM_(Id = ${id})`, error);
  }
};

const getLayoutItemsList = async (
  params: IGetLayoutItemsListParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetLayoutItemsListResponse>>(
      "LayoutItemSelecteds/GetLayoutItemSelecteds",
      {
        ...config,
        params,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_LAYOUT_ITEMS_LIST", error);
  }
};

const getCenterSettings = async (
  params: IGetCenterSettingsParams,
  config?: AxiosRequestConfig<any>,
) => {
  const token = await getLoggedInUser();
  try {
    const res = await customAxios.get<IResBase<IGetCenterSettingsResponse>>(
      "Center/GetSetting",
      {
        ...config,
        params,

        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_SETTINGS", error);
  }
};

const editCenterSettings = async (
  body: IEditCenterSettingsBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/UpdateSetting",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_SETTINGS", error);
  }
};

const setCenterDefaultDoctor = async (
  doctorId: number,
  config?: AxiosRequestConfig<any>,
) => {
  const res = await customAxios.put("Center/Setting/SetDefaultDoctor", null, {
    ...config,
    params: {
      ...config?.params,
      doctorId,
    },
    headers: {
      ...config?.headers,
      requiresAuth: true,
    },
  });

  return res?.data;
};

const getCenterDefaultDoctor = async (config?: AxiosRequestConfig<any>) => {
  const res = await customAxios.get("Center/Setting/GetDefaultDoctor", {
    ...config,
    headers: {
      ...config?.headers,
      requiresAuth: true,
    },
  });

  return res?.data;
};

const editAppSetting = async (
  body: IEditAppSettingBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "SiteSetting/EditSetting",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_APP_SETTING", error);
  }
};

const getCenterAppointments = async (
  params: IGetCenterAppointmentsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterAppointmentsResponse>>(
      "Center/GetAppoinments",
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_APPOINTMENTS", error);
  }
};

const cancelCenterAppointment = async (
  params: ICancelCenterAppointmentParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `DoctorReserveTimes/DeleteDoctorReserveTime/${params.DoctorReserveTimeId}`,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

const toggleCenterStatus = async (
  body: IGetToggleCenterStatusBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/ToggleCenterStatus",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_APPOINTMENTS", error);
  }
};

const toggleDoctorTraiff = async (
  body: IToggleDoctorTariffBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorTariffs/ToggleDoctorTariff",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.error("ERROR_IN_TOGGLE_DOCTOR_TARIFF", error);
  }
};

const getGalleryImageTypes = async (config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetGalleryImageTypesResponse[]>
    >("Gallery/GetGalleryImageTypes", config);
    if (!res) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_GALLERY_IMAGE_TYPES", error);
  }
};

const getLicenses = async (
  params: IGetLicensesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetLicensesResponse>>(
      "Licenses/GetLicenses",
      {
        ...config,
        params,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_LICENSES", error);
  }
};

const getLicenseById = async (id: number, config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetLicenseByIdResponse>>(
      `Licenses/GetLicenses/${id}`,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_LICENSE_BY_ID", error);
  }
};

const getLicenseByCenterId = async (
  params: IGetLicenseByCenterIdParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetLicenseByCenterIdResponse>>(
      "Licenses/GetLicensesByCenterId",
      {
        ...config,
        params,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_LICENSE_BY_CENTER_ID", error);
  }
};

const createLicense = async (
  body: ICreateLicenseBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Licenses/CreateLicenses",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_LICENSE", error);
  }
};

const editLicense = async (
  body: IEditLicenseBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Licenses/EditLicenses",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_LICENSE", error);
  }
};

const deleteLicense = async (id: number, config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `Licenses/DeleteLicenses/${id}`,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITING_LICENSE", error);
  }
};

const updateCenterLicense = async (
  body: IUpdateCenterLicenseBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Center/Update/UpdateLicenses",
      body,
      { ...config, headers: { requiresAuth: true } },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_UPDATING_CENTER_LICENSE", error);
  }
};

const getConsultationRequests = async (
  params: IGetConsultationRequestsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetConsultationRequestsResponse>
    >("PatientConsultationRequests/GetPatientConsultationRequests", {
      ...config,
      params,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CONSULTATION_REQUESTS", error);
  }
};

const getConsultationRequestById = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetConsultationRequestByIdResponse>
    >(`PatientConsultationRequests/GetPatientConsultationRequest/${id}`, {
      ...config,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CONSULTATION_REQUEST_BY_ID", error);
  }
};

const editConsultationRequest = async (
  body: IEditConsultationRequestBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "PatientConsultationRequests/EditPatientConsultationRequest",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_EDITTING_CONSULTATION_REQUEST", error);
  }
};

const deleteConsultationRequest = async (
  id: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.delete<IResBase<null>>(
      `PatientConsultationRequests/DeletePatientConsultationRequest/${id}`,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_CONSULTATION_REQUEST", error);
  }
};

const deleteCenterDoctorService = async (
  body: IDeleteCenterDoctorServiceBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      `Center/Update/DeleteDoctorServicesAvailable`,
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_DELETING_CENTER_DOCTOR_SERVICE", error);
  }
};

const getCenterUsers = async (
  params: {
    CenterId: number;
    Q?: string;
    PageNumber?: number;
    PageSize?: number;
  },
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<any>("/User/GetCenterUsers", {
      ...config,
      params,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;
    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_USERS", error);
  }
};

const changeCenterPassword = async (
  params: {
    userId: number;
    password: string;
  },
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<any>("/User/UpdatePassword", params, {
      ...config,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CHANGING_CENTER_PASSWORD", error);
  }
};

const getCenterBanks = async (
  params?: {
    CenterId?: number;
    BankName?: string;
    Status?: boolean;
    PageNumber?: number;
    PageSize?: number;
  },
  config?: AxiosRequestConfig<any>,
): Promise<any> => {
  try {
    const res = await customAxios.get("/Center/CenterBank/GetAll", {
      ...config,
      params,
      headers: {
        ...config?.headers,
        requiresAuth: true, // ✅ اضافه کردن برای consistency
      },
    });

    // ✅ بررسی وجود داده
    if (!res || !res.data) return;
    console.log("data", res);
    return res.data;
  } catch (error) {
    console.error("Error fetching center banks:", error);
    return null;
  }
};

const updateBankAccount = async (
  body: IUpdateBankAccountRequest,
  config?: AxiosRequestConfig,
) => {
  try {
    const res = await customAxios.post("/Center/CenterBank/Update", body, {
      ...config,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;

    console.log("data", res);
    return res.data;
  } catch (error) {
    console.error("Error fetching center banks:", error);
    return null;
  }
};

const deleteBankAccount = async (
  body: IDeleteBankAccountRequest,
  config: AxiosRequestConfig,
) => {
  try {
    const res = await customAxios.post("/Center/CenterBank/Delete", body, {
      ...config,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;
    console.log("data", res);
    return res.data;
  } catch (error) {
    console.error("Error fetching center banks:", error);
    return null;
  }
};

const createBankAccount = async (
  body: ICreateBankAccountRequest,
  config: AxiosRequestConfig,
) => {
  try {
    const res = await customAxios.post("/Center/CenterBank/Create", body, {
      ...config,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    if (!res || !res.data) return;
    console.log("data", res);
    return res.data;
  } catch (error) {
    console.error("Error fetching center banks:", error);
    return null;
  }
};

const updateCenterBankStatus = async (
  body: IUpdateBankAccountStatus,
  config: AxiosRequestConfig,
) => {
  try {
    const res = await customAxios.post(
      "/Center/CenterBank/UpdateStatus",
      body,
      {
        ...config,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return;

    console.log("data", res);
    return res.data;
  } catch (error) {
    console.error("Error fetching center banks:", error);
    return null;
  }
};

const addCenter = async (params: IAddCenter) => {
  try {
    const res = await customAxios.post("/Center/CreateCenter", params);
    return res?.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export {
  updateCenterBankStatus,
  createBankAccount,
  deleteBankAccount,
  updateBankAccount,
  getPatientReceptionRecord,
  getPatientReceptionRecordByReceptionId,
  getPatientReservedTimes,
  getPatientMedicalFiles,
  editPatientProfile,
  getDoctorsShifts,
  getDoctorsShiftByShiftId,
  createDoctorShift,
  editDoctorShift,
  deleteDoctorShift,
  createBlog,
  editBlog,
  deleteBlog,
  createBlogCategory,
  getBlogCategories,
  deleteBlogCategory,
  changeAdminBlogStatus,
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
  editCenterBaseInsurance,
  editCenterSupplementalInsurances,
  editCenterDepartments,
  editCenterDepartmentName,
  addCenterPicture,
  editCenterPicture,
  deleteCenterPicture,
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
  toggleInsuranceStatus,
  toggleCenterInsuranceStatus,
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
  getIranProvinces,
  getIranProvinceById,
  createIranProvince,
  editIranProvince,
  deleteIranProvince,
  getIranCities,
  getIranCityById,
  createIranCity,
  editIranCity,
  deleteIranCity,
  addDoctorToCenter,
  toggleCenterDoctorStatus,
  deleteCenterDoctorFromDepartment,
  deleteCenterDoctor,
  getCenterDepartments,
  getCenterPictures,
  getCenterInsuranceContracts,
  getCenterSupplementInsuranceContracts,
  getCenterAvailableServices,
  toggleCenterDepartmentStatus,
  getCenterDoctorShifts,
  toggleAvailabeService,
  getDoctorAvailableServices,
  updateDoctorAvailableServices,
  toggleCenterDoctorService,
  getCenterGeneralInfos,
  getPatientGeneralInfos,
  getDoctorVisitInfo,
  getDoctorConsulations,
  getDoctorConsulationById,
  createDoctorConsultation,
  editDoctorConsultation,
  deleteDoctorConsultation,
  toggleDoctorConsulation,
  toggleBlogCommentStatus,
  getFeedBack,
  createFeedback,
  toggleFeedbackStatus,
  deleteFeedback,
  createMedicalFile,
  deleteMedicalFile,
  getPatientDiseases,
  getPatientVitalSigns,
  getPatientAllergies,
  getLayoutItems,
  createLayoutItems,
  editLayoutItems,
  deleteLayoutItems,
  getLayoutItemsList,
  getCenterSettings,
  editCenterSettings,
  editAppSetting,
  getCenterAppointments,
  getQA,
  createQA,
  updateQA,
  toggleQAStatus,
  deleteQA,
  toggleCenterStatus,
  toggleDoctorTraiff,
  getGalleryImageTypes,
  getLicenses,
  getLicenseById,
  getLicenseByCenterId,
  createLicense,
  editLicense,
  deleteLicense,
  updateCenterLicense,
  getConsultationRequests,
  getConsultationRequestById,
  editConsultationRequest,
  deleteConsultationRequest,
  deleteCenterDoctorService,
  getCenterUsers,
  changeCenterPassword,
  getCenterBanks,
  addCenter,
  setCenterDefaultDoctor,
  getCenterDefaultDoctor,
  cancelCenterAppointment,
  deleteService,
};
