import { customAxios, IResBase } from "@/config/interceptor";
import { getLoggedInUser } from "@/lib/getLoggedInUser";
import { ICreatePortfolio, IGetAllPortfolio } from "./types";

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

const AddCenterPortfolio = async (data: ICreatePortfolio) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.post<IResBase<any>>(
      "/api/CenterPortfolio/AddCenterPortfolio",
      data,
      {
        headers: {
          Authorization: `Bearer ${token?.token}`,
          "Content-Type": "application/json",
        },
      },
    );

    return res.data;
  } catch {}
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
