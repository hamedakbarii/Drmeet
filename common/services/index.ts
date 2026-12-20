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
import { IGetCenterDoctorsParams } from "./models/IGetCenterDoctorsParams";
import { IGetCenterDoctorsResponse } from "./models/IGetCenterDoctorsResponse";
import { IGetAvailableServicesSelectListParams } from "./models/IGetAvailableServicesSelectListParams";
import { IGetCenterBlogsParams } from "./models/IGetCenterBlogsParams";
import { IGetCenterBlogsResponse } from "./models/IGetCenterBlogsResponse";
import { IGetAdminBlogsParams } from "./models/IGetAdminBlogsParams";
import { IGetAdminBlogsResponse } from "./models/IGetAdminBlogsResponse";
import { IGetBlogsByCenterParams } from "./models/IGetBlogsByCenterParams";
import { IGetBlogsByCenterResponse } from "./models/IGetBlogsByCenterResponse";
import { IGetPatientSelectListParams } from "./models/IGetPatientSelectListParams";
import { IGetPatientSelectListResponse } from "./models/IGetPatientSelectListResponse";
import { ICreateBlogCommentBody } from "./models/ICreateBlogCommentBody";
import { IEditBlogCommentBody } from "./models/IEditBlogCommentBody";
import { IDeleteBlogCommentBody } from "./models/IDeleteBlogCommentBody";
import { ICreateDoctorCommentBody } from "./models/ICreateDoctorCommentBody";
import { IEditDoctorCommentBody } from "./models/IEditDoctorCommentBody";
import { IDeleteDoctorCommentBody } from "./models/IDeleteDoctorCommentBody";
import { IGetDoctorCommentsParams } from "./models/IGetDoctorCommentsParams";
import { IGetDoctorCommentsResponse } from "./models/IGetDoctorCommentsResponse";
import { IGetBlogCommentsParams } from "./models/IGetBlogCommentsParams";
import { IGetBlogCommentsResponse } from "./models/IGetBlogCommentsResponse";
import { ICreateCenterCommentBody } from "./models/ICreateCenterCommentBody";
import { IGetCenterCommentsParams } from "./models/IGetCenterCommentsParams";
import { IGetCenterCommentsResponse } from "./models/IGetCenterCommentsResponse";
import { IGetInsurnacesSelectListParams } from "./models/IGetInsurnacesSelectListParams";
import { IGetInsurnacesSelectListResponse } from "./models/IGetInsurnacesSelectListResponse";
import { IEditPasswordBody } from "./models/IEditPasswordBody";
import { IGetCenterDoctorsSelectListParams } from "./models/IGetCenterDoctorsSelectListParams";
import { IGetCenterDoctorsSelectListResponse } from "./models/IGetCenterDoctorsSelectListResponse";
import { IGetUserDetailParams } from "./models/IGetUserDetailParams";
import { IGetCenterSlidersParams } from "./models/IGetCenterSlidersParams";
import { IGetCenterSlidersResponse } from "./models/IGetCenterSlidersResponse";
import { IGetBanksSelectListParams } from "./models/IGetBanksSelectListParams";
import { IGetBanksSelectListResponse } from "./models/IGetBanksSelectListResponse";
import { IGetPaymentUrlParams } from "./models/IGetPaymentUrlParams";
import { IGetPaymentUrlResponse } from "./models/IGetPaymentUrlResponse";
import { ICheckRegistrationParams } from "./models/ICheckRegistrationParams";
import { IAuthResponse } from "@/modules/auth/services/models/IAuthResponse";
import { ICreatePatientByOtpBody } from "./models/ICreatePatientByOtpBody";
import { ISendSmsVerficationByPhoneNumberBody } from "./models/ISendSmsVerficationByPhoneNumberBody";
import { IGetCenterSelectListParams } from "./models/IGetCenterSelectListParams";
import { IGetCenterSelectListResponse } from "./models/IGetCenterSelectListResponse";
import { ISendSmsVerficationByUserNameBody } from "./models/ISendSmsVerficationByUserNameBody";
import { IRequestConsultationBody } from "./models/IRequestConsultationBody";
import { getLoggedInUser } from "@/lib/getLoggedInUser";

const getIranProvinces = async (config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetIranProvinceResponse[]>>(
      "Iran/province",
      config,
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
      config,
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_EXPERTISES_LIST", error);
  }
};

const getCenters = async (
  params: IGetCenterParams,
  config?: AxiosRequestConfig<any>,
) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.get<IResBase<IGetCenterResponse>>("Center", {
      ...config,
      params,
      headers: {
        Authorization: `Bearer ${token?.token}`,
      },
    });
    if (!res || !res.data) return;

    const { data } = res.data;
    console.log("centers data", data);
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTERS", error);
  }
};

const getUserDetail = async (
  params: IGetUserDetailParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetUserDetailResponse>>(
      "Account/GetDetailsUser",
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
    console.log("ERROR_IN_GETTING_USER_ACCOUNT_DETAILS", error);
  }
};

const getDoctorBlogs = async (params: IGetDoctorBlogsParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorBlogsResponse>>(
      "blogs/GetBlogByDoctorId",
      {
        params,
      },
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
    const { CenterId, ...rest } = params;
    const res = await customAxios.get<IResBase<IGetCenterBlogsResponse>>(
      `blogs/list/${CenterId}`,
      {
        params: rest,
      },
    );

    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_BLOGS", error);
  }
};


const getBlogsByCenterId = async (
  centerId: number,
  params: IGetBlogsByCenterParams,
) => {
  try {
    const res = await customAxios.get<any>(
      `blogs/by_center/${centerId}`,
      {
        params,
        headers: {
          requiresAuth: true,
        },
      },
    );

    if (!res || !res.data) return;

    const payload = res.data?.value ?? res.data?.data ?? res.data;
    const list = Array.isArray(payload?.list) ? payload.list : [];
    const pagination = payload?.pagination ?? {
      totalCount: list.length,
      totalPages: 1,
      pageNumber: params.PageNumber ?? 1,
      pageSize: params.PageSize ?? 10,
    };

    return { list, pagination } as IGetBlogsByCenterResponse;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOGS_BY_CENTER_ID", error);
  }
};

const getAdminBlogs = async (params: IGetAdminBlogsParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetAdminBlogsResponse>>(
      "blogs/admin",
      {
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
    console.log("ERROR_IN_GETTING_ADMIN_BLOGS", error);
  }
};

const getDoctorSliders = async (params: IGetDoctorSlidersParams) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorSlidersResponse>>(
      "Sliders/GetSlidersByDoctorId",
      {
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_SLIDERS", error);
  }
};

const getCenterTypes = async (
  params: IGetCenterTypeParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterTypesResponse>>(
      "CenterTypes/GetCenterTypes",
      { ...config, params },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_TYPES", error);
  }
};

const getAppSettings = async (config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetAppSettingsResponse>>(
      "SiteSetting",
      config,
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
  config?: AxiosRequestConfig<any>,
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

const getCenterDoctors = async (
  params: IGetCenterDoctorsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterDoctorsResponse>>(
      `Center/GetCenterDoctor`,
      { ...config, params },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_DOCTORS", error);
  }
};

const syncDoctorsWithParsizTeb = async () => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.post<IResBase<null>>(
      "doctor/SyncWithParsizTeb",
      {
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );
    return res.data;
  } catch (err) {
    console.log("ERROR_IN_SYNCING_DOCTORS_WITH_PARSIZTEB", err);
    throw err;
  }
};

const getPatientSelectList = async (
  params: IGetPatientSelectListParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetPatientSelectListResponse>>(
      "patient/SelectList",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_SELECT_LIST", error);
  }
};

const getBlogComments = async (
  params: IGetBlogCommentsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetBlogCommentsResponse>>(
      "BlogsComment/GetBlogComment",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BLOG_COMMENTS", error);
  }
};

const createBlogComment = async (
  body: ICreateBlogCommentBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "BlogsComment/CreateCommentBlog",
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

const editBlogComment = async (
  body: IEditBlogCommentBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "BlogsComment/UpdateCommentBlog",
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

const deleteBlogComment = async (
  body: IDeleteBlogCommentBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "BlogsComment/DeleteCommentBlog",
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

const getDoctorComments = async (
  params: IGetDoctorCommentsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorCommentsResponse>>(
      "DoctorsComment/GetCommentsDoctorId",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_COMMENTS", error);
  }
};

const createDoctorComment = async (
  body: ICreateDoctorCommentBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorsComment/CreateCommentDoctor",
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
    console.log("ERROR_IN_CREATING_DOCTOR_COMMENT", error);
  }
};

const editDoctorComment = async (
  body: IEditDoctorCommentBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorsComment/UpdateCommentDoctor",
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
    console.log("ERROR_IN_CREATING_DOCTOR_COMMENT", error);
  }
};

const deleteDoctorComment = async (
  body: IDeleteDoctorCommentBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "DoctorsComment/DeleteCommentDoctor",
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
    console.log("ERROR_IN_CREATING_DOCTOR_COMMENT", error);
  }
};

const getCenterComments = async (
  params: IGetCenterCommentsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterCommentsResponse>>(
      "CentersComment/GetCommentsCenterId",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_CENTER_COMMENT", error);
  }
};

const createCenterComment = async (
  body: ICreateCenterCommentBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "CentersComment/CreateCommentCenter",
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
    console.log("ERROR_IN_CREATING_CENTER_COMMENT", error);
  }
};

const getInsurnacesSelectList = async (
  params: IGetInsurnacesSelectListParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetInsurnacesSelectListResponse>
    >("Insurances/GetInsurancesSelectedList", {
      ...config,
      params,
    });
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_INSURANCES_SELECT_LIST", error);
  }
};

const editPassword = async (
  body: IEditPasswordBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "Account/EditPassword",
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
    console.log("ERROR_IN_EDITING_PASSWORD", error);
  }
};

const getCenterDoctorsSelectList = async (
  params: IGetCenterDoctorsSelectListParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetCenterDoctorsSelectListResponse>
    >("doctor/CenterDoctorSelectList", {
      ...config,
      ...params,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    if (!res) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_DOCTORS_SELECT_LIST", error);
  }
};

const getCenterSliders = async (
  params: IGetCenterSlidersParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterSlidersResponse>>(
      "Sliders/GetSlidersByCenterId",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_SLIDERS", error);
  }
};

const getBanksSelectList = async (
  params: IGetBanksSelectListParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetBanksSelectListResponse>>(
      "Banks/SelectList",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BANKS_SELECT_LIST", error);
  }
};

const getPaymentUrl = async (
  params: IGetPaymentUrlParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetPaymentUrlResponse>>(
      `Payment/GetPaymentLink`,
      {
        ...config,
        params,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_BANKS_SELECT_LIST", error);
  }
};

const checkRegistration = async (
  params: ICheckRegistrationParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<boolean>>(
      "OTP/CheckUserByUserName",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_IS_REGISTERED_BY_PHONE_NUMBER", error);
  }
};

const createPatientByOtp = async (
  body: ICreatePatientByOtpBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<IAuthResponse>>(
      "patient/CreatePatientByOTP",
      body,
      config,
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_PATIENT_BY_OTP", error);
  }
};

const sendSmsVerficationByPhoneNumber = async (
  body: ISendSmsVerficationByPhoneNumberBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "OTP/SendOTPCodeByMobile",
      body,
      config,
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_SENDING_SMS_VERIFICATION_BY_PHONE_NUMBER", error);
  }
};

const sendSmsVerficationByUserName = async (
  body: ISendSmsVerficationByUserNameBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "OTP/SendOTPCodeByUserName",
      body,
      config,
    );
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_SENDING_SMS_VERIFICATION_BY_PHONE_NUMBER", error);
  }
};

const getCenterSelectList = async (
  params: IGetCenterSelectListParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterSelectListResponse>>(
      "Center/SelectList",
      { ...config, params },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_SELECT_LIST", error);
  }
};

const requestConsultation = async (
  body: IRequestConsultationBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "PatientConsultationRequests/CreatePatientConsultationRequest",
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
    console.log("ERROR_IN_REQUESTING_CONSULTATION", error);
  }
};

export {
  getIranProvinces,
  getExpertises,
  getCenters,
  getUserDetail,
  getDoctorBlogs,
  getCenterBlogs,
  getBlogsByCenterId,
  getAdminBlogs,
  getDoctorSliders,
  getCenterSliders,
  getCenterTypes,
  getAppSettings,
  getAvailableServicesSelectList,
  getCenterDoctors,
  getPatientSelectList,
  getBlogComments,
  createBlogComment,
  editBlogComment,
  deleteBlogComment,
  getDoctorComments,
  createDoctorComment,
  editDoctorComment,
  deleteDoctorComment,
  getCenterComments,
  createCenterComment,
  getInsurnacesSelectList,
  editPassword,
  getCenterDoctorsSelectList,
  getBanksSelectList,
  getPaymentUrl,
  checkRegistration,
  createPatientByOtp,
  sendSmsVerficationByPhoneNumber,
  sendSmsVerficationByUserName,
  getCenterSelectList,
  requestConsultation,
  syncDoctorsWithParsizTeb,
};
