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

    toast.success(res?.data?.message);
    return res.data;
  } catch (err: any) {
    console.log(err);
    throw err;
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
