import axios from "axios";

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
    // TODO: Get stored token of User using Auth.js
    // const token = getItem("token");

    // if (token) opt.headers.Authorization = "Bearer " + token;

    return opt;
  },
  (error) => {
    return Promise.reject(error);
  }
);

customAxios.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    try {
      const { status, data, request, statusText } = error?.response;
      console.log("API ERROR: ", error);

      const err = (data?.errors ?? ([] as string[])).join(",");
      const warnings = (data?.warnings ?? ([] as string[])).join(",");

      if (warnings.length) console.error(warnings);

      if (err.length) console.error(err);

      if (err.status === 404) console.error("آدرس API نادرست است");

      if (err.status === 401) console.error("ابتدا وارد حساب خود شوید");

      if (status === 500) console.error("خطایی در سرور رخ داده است");

      if (status === 503) console.error("این سرویس موقتا در دسترس نمی باشد");

      console.error(
        `${status}-${statusText} : خطا در ارسال درخواست به سرور ,  ${request?.responseURL}`
      );
    } catch (error) {
      console.log("Axios Error :", error);
    }

    return Promise.reject(error);
  }
);

export { customAxios };
