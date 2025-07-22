import axios from "axios";
import toast from "react-hot-toast";

import { getLoggedInUser } from "@/lib/getLoggedInUser";
import { getLoggedInUserServer } from "@/app/_actions/getLoggedInUserServer";

export interface IResBase<T> {
  data: T | null;
  errors: string[] | null;
  message: string | null;
  statusCode: number;
}

const customAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL_DRMEET,
});

customAxios.interceptors.request.use(
  async (opt) => {
    const isClient = typeof window !== "undefined";
    const requiresAuth = !!opt.headers.requiresAuth; // custom flag

    if (isClient && requiresAuth) {
      const token = await getLoggedInUser();

      if (!token) return opt;

      opt.headers.Authorization = "Bearer " + token.token;
    }

    if (!isClient && requiresAuth) {
      const token = await getLoggedInUserServer();

      if (!token) return opt;

      opt.headers.Authorization = "Bearer " + token.token;
    }

    // const cookie = await cookies();

    // const store = cookie.get("appStore");

    // if (!store) return opt;

    // const parsedStore: IAppStoreState | undefined = JSON.parse(store.value);
    // if (!parsedStore) return opt;

    // if (parsedStore.user)
    //   opt.headers.Authorization = "Bearer " + parsedStore.user.token.token;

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

      if (warnings.length) toast.error(warnings);

      if (err.length) toast.error(err);

      if (err.status === 404) toast.error("آدرس API نادرست است");

      if (err.status === 401) toast.error("ابتدا وارد حساب خود شوید");

      if (status === 500) toast.error("خطایی در سرور رخ داده است");

      if (status === 503) toast.error("این سرویس موقتا در دسترس نمی باشد");
    } catch (error) {
      console.log("Axios Error :", error);
    }

    return Promise.reject(error);
  }
);

export { customAxios };
