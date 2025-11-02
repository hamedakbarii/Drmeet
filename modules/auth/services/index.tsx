import { AxiosRequestConfig } from "axios";
import { customAxios, IResBase } from "@/config/interceptor";
import { IRegisterPatientBody } from "./models/IRegisterPatientBody";
import { IRegisterPatientResnponse } from "./models/IRegisterPatientResnponse";
import { IRegisterDoctorResnponse } from "./models/IRegisterDoctorResnponse";
import { IRegisterDoctorBody } from "./models/IRegisterDoctorBody";
import { ICenterRegisterBody } from "./models/ICenterRegisterBody";
import { ICenterRegisterResponse } from "./models/ICenterRegisterResponse";
import { ILoginBody } from "./models/ILoginBody";
import { ILoginResponse } from "./models/ILoginResponse";

const Login = async (body: ILoginBody, config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.post<IResBase<ILoginResponse>>(
      "Account/GlobalLogin",
      body,
      config
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log(error);
  }
};

const RegisterPatient = async (
  body: IRegisterPatientBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<IRegisterPatientResnponse>>(
      "patient/Create",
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
  config?: AxiosRequestConfig<any>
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
  config?: AxiosRequestConfig<any>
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

export { Login, RegisterPatient, RegisterDoctor, CenterRegister };
