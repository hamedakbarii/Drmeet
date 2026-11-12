import { customAxios, IResBase } from "@/config/interceptor";
import { getLoggedInUser } from "@/lib/getLoggedInUser";
import { ICreatePortfolio, IGetAllPortfolio } from "./types";
import toast from "react-hot-toast";

const GetAllByPortfolio = async (params: IGetAllPortfolio) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.get<IResBase<any>>(
      "CenterPortfolio/GetAllByCenterPortfolio",
      {
        params: params,
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    return res.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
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

const DeleteCenterPortfolio = async (centerId: number, portfolioId: number) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.delete(
      `CenterPortfolio/RemoveCenterPortfolio/${centerId}`,
      {
        params: {
          portfolioId,
        },
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    return res.data;
  } catch (error) {
    console.error("ERROR_IN_DELETING_CENTER_PORTFOLIO:", error);
    throw error;
  }
};

export { GetAllByPortfolio, AddCenterPortfolio, DeleteCenterPortfolio };
