import axios from "axios";
import toast from "react-hot-toast";

import { getLoggedInUser } from "@/lib/getLoggedInUser";
import { getLoggedInUserServer } from "@/app/_actions/getLoggedInUserServer";

export interface IResBase<T> {
  list: never[];
  data: T | null;
  errors: string[] | null;
  message: string | null;
  statusCode: number;
}

const customAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

const statusMessages: Record<number, string> = {
  400: "درخواست نامعتبر است",
  401: "ابتدا وارد حساب خود شوید",
  403: "شما دسترسی لازم را ندارید",
  404: "آدرس API نادرست است",
  500: "خطایی در سرور رخ داده است",
  503: "این سرویس موقتاً در دسترس نمی باشد",
};

const isPersian = (value: string) => /[\u0600-\u06FF]/.test(value);

const isCanceled = (error: unknown) => {
  const e = error as {
    code?: string;
    name?: string;
    message?: string;
  } | null;

  return (
    e?.code === "ERR_CANCELED" ||
    e?.name === "CanceledError" ||
    e?.message === "canceled"
  );
};

const getErrorMessage = (error: unknown) => {
  const e = error as {
    response?: {
      status?: number;
      data?: {
        message?: string;
        errors?: string[];
        warnings?: string[];
      };
    };
  } | null;

  const status = e?.response?.status;
  const data = e?.response?.data;

  const messages = [
    ...(Array.isArray(data?.errors) ? data.errors : []),
    ...(Array.isArray(data?.warnings) ? data.warnings : []),
    typeof data?.message === "string" ? data.message : "",
  ].filter((message): message is string => Boolean(message) && isPersian(message));

  // Never expose raw Axios/English errors (e.g. "UnAuthorized") to the user.
  return (
    messages[0] ??
    (status ? statusMessages[status] : undefined) ??
    "مشکلی پیش آمده، دوباره تلاش کنید"
  );
};

customAxios.interceptors.request.use(
  async (opt) => {
    const isClient = typeof window !== "undefined";
    const requiresAuth = !!opt.headers.requiresAuth; // custom flag

    if (requiresAuth) {
      const token = isClient
        ? await getLoggedInUser()
        : await getLoggedInUserServer();

      if (token) opt.headers.Authorization = "Bearer " + token.token;
    }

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
    // Canceled requests are expected on navigation/unmount; they are not user
    // facing errors and must not produce a toast.
    if (!isCanceled(error)) {
      toast.error(getErrorMessage(error), { id: "api-error" });
    }

    return Promise.reject(error);
  }
);

export { customAxios };
