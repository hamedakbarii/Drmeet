import { customAxios, IResBase } from "@/config/interceptor";
import { AxiosRequestConfig } from "axios";
import { IGetCenterByIdResponse } from "./models/IGetCenterByIdResponse";

const getCenterById = async (id: number, config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterByIdResponse>>(
      `Center/GetCenter/${id}`,
      config
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_BY_ID", error);
  }
};

export interface ICenterWorkingHour {
  id?: number;
  dayOfWeek: number;
  startTime: string | null;
  endTime: string | null;
  isClosed: boolean;
  isOpen24Hours: boolean;
}

// This endpoint is protected, so it is fetched with the current session token
// when available. Anonymous visitors simply get an empty schedule.
const getCenterWorkingHours = async (
  centerId: number,
): Promise<ICenterWorkingHour[]> => {
  try {
    const tokenRes = await fetch("/api/auth", { credentials: "include" });
    const token = tokenRes.ok ? ((await tokenRes.json()) as { token?: string }) : null;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/Center/GetCenterWorkingHoursByCenter?centerId=${centerId}`,
      {
        headers: token?.token
          ? { Authorization: `Bearer ${token.token}` }
          : undefined,
      },
    );

    if (!res.ok) return [];

    const json = await res.json();
    const rawList =
      (Array.isArray(json) && json) ||
      (Array.isArray(json?.data) && json.data) ||
      (Array.isArray(json?.data?.data) && json.data.data) ||
      (Array.isArray(json?.data?.data?.list) && json.data.data.list) ||
      [];

    const dayNames = [
      "شنبه",
      "یکشنبه",
      "دوشنبه",
      "سه شنبه",
      "چهارشنبه",
      "پنج شنبه",
      "جمعه",
    ];

    return rawList.map((item: any) => {
      const rawDay = item.dayOfWeek ?? item.DayOfWeek ?? 0;
      const dayOfWeek =
        typeof rawDay === "string"
          ? Math.max(
              0,
              dayNames.findIndex((name) => name.replace(/\s/g, "") === rawDay.replace(/\s/g, "")),
            )
          : rawDay;

      return {
        id: item.id ?? item.Id,
        dayOfWeek,
        startTime: item.startTime ?? item.StartTime ?? null,
        endTime: item.endTime ?? item.EndTime ?? null,
        isClosed: item.isClosed ?? item.IsClosed ?? false,
        isOpen24Hours: item.isOpen24Hours ?? item.IsOpen24Hours ?? false,
      };
    });
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_WORKING_HOURS", error);
    return [];
  }
};

export { getCenterById, getCenterWorkingHours };
