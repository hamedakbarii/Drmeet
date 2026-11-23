import { customAxios, IResBase } from "@/config/interceptor";
import { IGetDoctorsSelectListParams } from "./models/IGetDoctorsSelectListParams";
import { IGetDoctorsSelectListResponse } from "./models/IGetDoctorsSelectListResponse";
import { IGetDoctorsParams } from "./models/IGetDoctorsParams";
import { IGetDoctorsResponse } from "./models/IGetDoctorsResponse";
import { IGetDoctorByIdResponse } from "./models/IGetDoctorByIdResponse";
import { IGetDoctorsFiltersResponse } from "./models/IGetDoctorsFiltersResponse";
import { IGetAvailableAppointmentsParams } from "./models/IGetAvailableAppointmentsParams";
import { IGetAvailableAppointmentsResponse } from "./models/IGetAvailableAppointmentsResponse";
import { IReserveAppointmentBody } from "./models/IReserveAppointmentBody";
import { AxiosRequestConfig } from "axios";
import { IGetDoctorNearestReserveTimeParams } from "./models/IGetDoctorNearestReserveTimeParams";
import { IGetDoctorNearestReserveTimeResponse } from "./models/IGetDoctorNearestReserveTimeResponse";
import { IGetDoctorAvailableReserveTimesParams } from "./models/IGetDoctorAvailableReserveTimesParams";
import { IGetDoctorAvailableReserveTimesResponse } from "./models/IGetDoctorAvailableReserveTimesResponse";
import { ICreateReserveTimeBody } from "./models/ICreateReserveTimeBody";
import { IGetParsizTebCenterDepartmentsParams } from "./models/IGetParsizTebCenterDepartmentsParams";
import { IGetParsizTebCenterDepartmentsResponse } from "./models/IGetParsizTebCenterDepartmentsResponse";
import { IGetParsizTebDoctorShiftTimesParams } from "./models/IGetParsizTebDoctorShiftTimesParams";
import { IGetParsizTebDoctorShiftTimesResponse } from "./models/IGetParsizTebDoctorShiftTimesResponse";
import { ICreateReserveTimeBasedOnParsizTebShiftTimesBody } from "./models/ICreateReserveTimeBasedOnParsizTebShiftTimesBody";
import { ICreateReserveTimeResponse } from "./models/ICreateReserveTimeResponse";
import { IGetDoctorReservedTimesParams } from "./models/IGetDoctorReservedTimesParams";
import { ICreateReserveTimeBasedOnParsizTebShiftTimesResponse } from "./models/ICreateReserveTimeBasedOnParsizTebShiftTimesResponse";
import { IGetDoctorAvaialbleShiftsParams } from "./models/IGetDoctorAvaialbleShiftsParams";
import { IGetParsizTebDoctorAvailableShiftsParams } from "./models/IGetParsizTebDoctorAvailableShiftsParams";
import { nearestShiftDate } from "./models/IGetDoctorFirstShiftTimes";
import { IGetAppointmentSettingResponse } from "./models/IGetAppointmentSettingResponse";

const getDoctors = async (
  params: IGetDoctorsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorsResponse>>(
      "doctor/GetByCenterType",
      {
        ...config,
        params,
        paramsSerializer: {
          indexes: null,
        },
      },
    );

    if (!res || !res.data) return;
    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_DOCTORS", error);
  }
};

const getDoctorFilters = async () => {
  try {
    const res =
      await customAxios.get<IResBase<IGetDoctorsFiltersResponse>>(
        "doctor/filters",
      );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTORS_SELECT_LIST", error);
  }
};

const getDoctorsSelectList = async (
  params: IGetDoctorsSelectListParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorsSelectListResponse>>(
      "doctor/SelectList",
      { ...config, params },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTORS_SELECT_LIST", error);
  }
};

const getDoctorById = async (
  id: number,
  centerId?: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetDoctorByIdResponse>>(
      `doctor/${id}/Profile`,
      {
        ...config,
        params: {
          ...config?.params,
          // The API requires centerId. 0 means "any center": it still returns
          // the doctor with all of their centers, so direct links without a
          // centerId query param keep working.
          centerId: centerId ?? 0,
        },
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_DOCTOR_BY_ID", error);
  }
};

// Public endpoint: returns the booking system used by a center (DrMeet / ParsizTeb).
// Called from the server so sensitive fields in the response are never sent to the client.
const getAppointmentSetting = async (
  centerId: number,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<IGetAppointmentSettingResponse>>(
      "Appointment/GetSetting",
      {
        ...config,
        params: {
          ...config?.params,
          CenterId: centerId,
        },
      },
    );
    if (!res || !res.data) return;

    return res.data.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_APPOINTMENT_SETTING", error);
  }
};

const getDoctorAvailableAppointments = async (
  params: IGetAvailableAppointmentsParams,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetAvailableAppointmentsResponse[]>
    >("Appointment/available", { params });

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_DOCTOR_AVAILABLE_APPOINTMENTS", error);
  }
};

const reserveAppointment = async (
  body: IReserveAppointmentBody,
  config?: AxiosRequestConfig<IReserveAppointmentBody> | undefined,
) => {
  try {
    const res = await customAxios.post<IResBase<null>>("Appointment", body, {
      ...config,
      headers: {
        requiresAuth: true,
      },
    });

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_RESERVE_APPOINTMENT", error);
  }
};

const getPatienAppointment = async () => {
  try {
    const res = await customAxios.get<IResBase<any>>("patient/appointment", {
      headers: {
        requiresAuth: true,
      },
    });

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_APPOINTMENT", error);
  }
};

const getDoctorAvailableReserveTimes = async (
  params: IGetDoctorAvailableReserveTimesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetDoctorAvailableReserveTimesResponse>
    >("DoctorReserveTimes/GetFreeTimeDoctorReserveTimes", {
      ...config,
      params,
    });
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_RESERVE_TIMES", error);
  }
};

const getDoctorNearestReserveTime = async (
  params: IGetDoctorNearestReserveTimeParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetDoctorNearestReserveTimeResponse>
    >("DoctorReserveTimes/GetFreeNearestTimeDoctorReserveTimes", {
      ...config,
      params,
    });
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_NEAREST_FREE_TIME", error);
  }
};

const createReserveTime = async (
  body: ICreateReserveTimeBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<IResBase<ICreateReserveTimeResponse>>(
      "DoctorReserveTimes/CreateDoctorReserveTime",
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
    console.log("ERROR_IN_CREATING_RESERVE_TIME", error);
  }
};

const getParsizTebCenterDepartments = async (
  params: IGetParsizTebCenterDepartmentsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetParsizTebCenterDepartmentsResponse[]>
    >("Appointment/GetDepartment", {
      ...config,
      params,
    });
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PARSIZ_TEB_CENTER_DEPARTMENTS", error);
  }
};

const getParsizTebDoctorShiftTimes = async (
  params: IGetParsizTebDoctorShiftTimesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetParsizTebDoctorShiftTimesResponse[]>
    >("Appointment/GetDoctorShiftTimes", {
      ...config,
      params,
    });
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PARSIZ_TEB_DOCTOR_SHIFTS_TIMES", error);
  }
};

const createReserveTimeBasedOnParsizTebShiftTimes = async (
  body: ICreateReserveTimeBasedOnParsizTebShiftTimesBody,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.post<
      IResBase<ICreateReserveTimeBasedOnParsizTebShiftTimesResponse>
    >("Appointment/CreateReserveTime", body, {
      ...config,
      headers: {
        ...config?.headers,
        requiresAuth: true,
      },
    });
    if (!res) return;

    return res.data;
  } catch (error) {
    console.log(
      "ERROR_IN_CREATING_RESERVE_TIME_BASED_ON_PARSIZ_TEB_SHIFT_TIMES",
    );
  }
};

const getDoctorReservedTimes = async (
  params: IGetDoctorReservedTimesParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<number[]>>(
      "patient/GetDoctorReservedTimesByPatient",
      {
        ...config,
        params,
        headers: {
          ...config?.headers,
          requiresAuth: true,
        },
      },
    );
    if (!res || !res.data) return null;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_RESERVED_TIMES", error);
  }
};

const getDoctorAvailableShifts = async (
  params: IGetDoctorAvaialbleShiftsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<string[]>>(
      "DoctorReserveTimes/GetDoctorReservedTimesFor30Day",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_SHIFTS", error);
  }
};

const getParsizTebDoctorAvailableShifts = async (
  params: IGetParsizTebDoctorAvailableShiftsParams,
  config?: AxiosRequestConfig<any>,
) => {
  try {
    const res = await customAxios.get<IResBase<string[]>>(
      "Appointment/GetDoctorFreeDates",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_SHIFTS", error);
  }
};

const getParsizTebDoctorNearestShift = async (params: any, config: any) => {
  try {
    const res = await customAxios.get<IResBase<nearestShiftDate>>(
      "Appointment/GetDoctorFirstShiftTimes",
      {
        ...config,
        params,
      },
    );
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_SHIFTS", error);
  }
};

export {
  getDoctors,
  getDoctorFilters,
  getDoctorsSelectList,
  getDoctorById,
  getAppointmentSetting,
  getDoctorAvailableAppointments,
  reserveAppointment,
  getPatienAppointment,
  getDoctorNearestReserveTime,
  getDoctorAvailableReserveTimes,
  createReserveTime,
  getParsizTebCenterDepartments,
  getParsizTebDoctorShiftTimes,
  createReserveTimeBasedOnParsizTebShiftTimes,
  getDoctorReservedTimes,
  getDoctorAvailableShifts,
  getParsizTebDoctorAvailableShifts,
  getParsizTebDoctorNearestShift,
};
