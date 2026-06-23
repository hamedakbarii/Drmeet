import { customAxios, IResBase } from "@/config/interceptor";
import { IGetAllPortfolio } from "./types";
import { getLoggedInUser } from "@/lib/getLoggedInUser";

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
    console.log("--res ==>", res);

    return res.data;
  } catch {}
};

export { GetAllByPortfolio };
