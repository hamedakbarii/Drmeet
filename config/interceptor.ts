import axios from "axios";
import { toast } from "react-hot-toast";

let isLoading = false;

export interface IResBase<T> {
  data: T | null;
  errors: string[] | null;
  message: string | null;
  statusCode: number;
  isLoading: boolean;
}

const customAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL_DRMEET,
  // config.headers = defaultHeaders()
});

customAxios.interceptors.request.use(
  (opt) => {
    isLoading = true;
    // TODO: Get stored token of User using Auth.js
    // const token = getItem("token");

    // if (token) opt.headers.Authorization = "Bearer " + token;

    return opt;
  },
  (error) => {
    isLoading = false;

    return Promise.reject(error);
  }
);

customAxios.interceptors.response.use(
  (response) => {
    isLoading = false;
    return response;
  },
  (error) => {
    try {
      isLoading = false;
      const { status, data, request, statusText } = error?.response;
      console.log("API ERROR: ", error);

      const err = (data?.errors ?? ([] as string[])).join(",");
      const warnings = (data?.warnings ?? ([] as string[])).join(",");

      if (warnings.length) {
        toast.custom(warnings);
        return;
      }

      if (err.length) return toast.error(err);

      if (err.status === 404) return toast.error("آدرس API نادرست است");

      if (err.status === 401) return toast.error("ابتدا وارد حساب خود شوید");

      if (status === 500) return toast.error("خطایی در سرور رخ داده است");

      if (status === 503)
        return toast.error("این سرویس موقتا در دسترس نمی باشد");

      toast.error(
        `${status}-${statusText} : خطا در ارسال درخواست به سرور ,  ${request?.responseURL}`
      );
    } catch (error) {
      console.log("Axios Error :", error);
    }

    return Promise.reject(error);
  }
);

export { customAxios };
