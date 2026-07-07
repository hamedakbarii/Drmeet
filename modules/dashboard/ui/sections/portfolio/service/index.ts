import { customAxios, IResBase } from "@/config/interceptor";
import { getLoggedInUser } from "@/lib/getLoggedInUser";
import { ICreatePortfolio, IGetAllPortfolio } from "./types";
import toast from "react-hot-toast";

const GetAllByPortfolio = async (params: IGetAllPortfolio) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.get<IResBase<any>>(
      "CenterPortfolio/GetAllByCenterAndDoctorPortfolio",
      {
        params: params,
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    return res.data;
  } catch {}
};

const AddCenterPortfolio = async (centerId: number, data: ICreatePortfolio) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.post<IResBase<any>>(
      `/CenterPortfolio/AddCenterPortfolio/${centerId}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token?.token}`,
          "Content-Type": "application/json",
        },
      },
    );

    toast.success(res?.data?.message || "نمونه کار با موفقیت اضافه شد");
    return res.data;
  } catch (err: any) {
    const message =
      err?.response?.data?.message || err?.message || "خطا در افزودن نمونه کار";

    toast.error(message);
  }
};

const DeleteCenterPortfolio = async (params: IGetAllPortfolio) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.post<IResBase<ICreatePortfolio>>(
      "/api/CenterPortfolio/",
      {
        params: params,
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    return res.data;
  } catch {}
};

export { GetAllByPortfolio, AddCenterPortfolio, DeleteCenterPortfolio };
