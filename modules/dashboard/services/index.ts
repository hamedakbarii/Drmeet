import { customAxios, IResBase } from "@/config/interceptor";
import { IGetPatientReceptionRecordResponse } from "./models/IGetPatientReceptionRecordResponse";
import { IGetPatientReceptionRecordByReceptionIdParams } from "./models/IGetPatientReceptionRecordByReceptionIdParams";
import { IGetPatientReceptionRecordByReceptionIdResponse } from "./models/IGetPatientReceptionRecordByReceptionIdResponse";
import { IGetPatientReceptionRecordParams } from "./models/IGetPatientReceptionRecordParams";
import { IGetPatientReservedTimesParams } from "./models/IGetPatientReservedTimesParams";
import { IGetPatientReservedTimesResponse } from "./models/IGetPatientReservedTimesResponse";
import { IGetPatientMedicalFilesParams } from "./models/IGetPatientMedicalFilesParams";
import { IGetPatientMedicalFilesResponse } from "./models/IGetPatientMedicalFilesResponse";
import { IGetPatientDetailResponse } from "./models/IGetPatientDetailResponse";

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

    return res.data;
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

const getPatientDetail = async () => {
  try {
    const res = await customAxios.get<IResBase<IGetPatientDetailResponse>>(
      "patient/Detail",
      {
        headers: {
          requiresAuth: true,
        },
      }
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_PATIENT_DETAIL", error);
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

export {
  getPatientReceptionRecord,
  getPatientReceptionRecordByReceptionId,
  getPatientReservedTimes,
  getPatientDetail,
  getPatientMedicalFiles,
};
