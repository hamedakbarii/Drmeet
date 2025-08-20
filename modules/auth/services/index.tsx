import { AxiosRequestConfig } from "axios";
import { customAxios, IResBase } from "@/config/interceptor";
import { ILoginPatientBody } from "./models/ILoginPatientBody";
import { IRegisterPatientBody } from "./models/IRegisterPatientBody";
import { IRegisterPatientResnponse } from "./models/IRegisterPatientResnponse";
import { ILoginPatientResponse } from "./models/ILoginPatientResponse";
import { ILoginDoctorBody } from "./models/ILoginDoctorBody";
import { ILoginDoctorResponse } from "./models/ILoginDoctorResponse";
import { IRegisterDoctorResnponse } from "./models/IRegisterDoctorResnponse";
import { IRegisterDoctorBody } from "./models/IRegisterDoctorBody";
import { ICenterLoginBody } from "./models/ICenterLoginBody";
import { ICenterLoginResponse } from "./models/ICenterLoginResponse";
import { ICenterRegisterBody } from "./models/ICenterRegisterBody";
import { ICenterRegisterResponse } from "./models/ICenterRegisterResponse";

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
  body: ILoginDoctorBody,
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

const CenterLogin = async (
  body: ICenterLoginBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<ICenterLoginResponse>>(
      "Account/CenterLogin",
      body,
      config
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CENTER_LOGIN", error);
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
      "doctor/CreateDoctor",
      body,
      config
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_REGISTER_DOCTOR", error);
  }
};

const CenterRegister = async (
  body: ICenterRegisterBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<ICenterRegisterResponse>>(
      "Center/CreateCenter",
      body,
      config
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CENTER_LOGIN", error);
  }
};

export {
  LoginPatient,
  DoctorLogin,
  CenterLogin,
  RegisterPatient,
  RegisterDoctor,
  CenterRegister,
};
