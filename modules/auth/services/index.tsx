import { AxiosRequestConfig } from "axios";

import { customAxios, IResBase } from "@/config/interceptor";
import { ILoginPatientBody } from "./models/ILoginPatientBody";
import { IRegisterPatientBody } from "./models/IRegisterPatientBody";
import { IRegisterPatientResnponse } from "./models/IRegisterPatientResnponse";
import { ILoginPatientResponse } from "./models/ILoginPatientResponse";
import { ILoginDoctorResponse } from "./models/ILoginDoctorResponse";
import { IRegisterDoctorResnponse } from "./models/IRegisterDoctorResnponse";
import { IRegisterDoctorBody } from "./models/IRegisterDoctorBody";

const LoginPatient = async (
  body: ILoginPatientBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<ILoginPatientResponse>>(
      "Account/PatientLogin",
      body,
      config
    );

    return res.data;
  } catch (error) {
    console.log(error);
  }
};

const DoctorLogin = async (
  body: ILoginPatientBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<ILoginDoctorResponse>>(
      "Account/DoctorLogin",
      body,
      config
    );

    return res.data;
  } catch (error) {
    console.log(error);
  }
};

const RegisterPatient = async (
  body: IRegisterPatientBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<IRegisterPatientResnponse>>(
      "patient",
      body,
      config
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_REGISTER_PATIENT", error);
  }
};

const RegisterDoctor = async (
  body: IRegisterDoctorBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<IRegisterDoctorResnponse>>(
      "Doctor",
      body,
      config
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_REGISTER_DOCTOR", error);
  }
};

export { LoginPatient, DoctorLogin, RegisterPatient, RegisterDoctor };
