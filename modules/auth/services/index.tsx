import { AxiosRequestConfig } from "axios";

import { customAxios, IResBase } from "@/config/interceptor";
import { ILoginBody } from "./models/ILoginBody";
import { ILoginResponse } from "./models/ILoginResponse";
import { IRegisterBody } from "./models/IRegisterBody";
import { IRegisterResnponse } from "./models/IRegisterResnponse";

const Login = async (
  body: ILoginBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<ILoginResponse>>(
      "Account/PatientLogin",
      body,
      config
    );

    return res.data;
  } catch (error) {
    console.log(error);
  }
};

const Register = async (
  body: IRegisterBody,
  config?: AxiosRequestConfig<any> | undefined
) => {
  try {
    const res = await customAxios.post<IResBase<IRegisterResnponse>>(
      "patient",
      body,
      config
    );

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_REGISTER_PATIENT", error);
  }
};

export { Login, Register };
