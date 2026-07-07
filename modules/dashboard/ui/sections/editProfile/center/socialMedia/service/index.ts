import { getLoggedInUserServer } from "@/app/_actions/getLoggedInUserServer";
import { customAxios, IResBase } from "@/config/interceptor";

interface IAddSocial {
  centerId: number | undefined | null;
  name: string;
  address: string;
  picture: string;
  pictureExtension: string;
}

const getCenterSocialMedia = async (centerId: number) => {
  const token = await getLoggedInUserServer();

  try {
    const res = await customAxios.get<IResBase<any>>(
      `/SocialMedia/GetAllByCenter/${centerId}`,
      {
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    console.log("--res:", res);
    return res.data;
  } catch (err) {
    console.log(err);
  }
};
const getAllSocialMedia = async () => {
  const token = await getLoggedInUserServer();

  try {
    const res = await customAxios.get<IResBase<any>>(
      `/SocialMedia/GetAllSocialMedia`,
      {
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    // console.log("--res:", res);
    return res.data;
  } catch (err) {
    console.log(err);
  }
};

const AddSocialMedia = async (params: IAddSocial) => {
  const token = await getLoggedInUserServer();

  try {
    const res = await customAxios.post<IResBase<any>>(
      "/api/SocialMedia/Add",
      params,
      {
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );
    return res.data;
  } catch (err) {
    console.log(err);
  }
};

const RemoveSocialMedia = async (id: number) => {
  const token = await getLoggedInUserServer();
  try {
    const res = await customAxios.get<IResBase<any>>(
      `/api/SocialMedia/Remove/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );
    return res.data;
  } catch (err) {
    console.log(err);
  }
};

const updateSocialMedia = async (id: number) => {
  const token = await getLoggedInUserServer();

  try {
    const res = await customAxios.post<IResBase<any>>(
      `/api/SocialMedia/Update/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );
    return res.data;
  } catch (err) {
    console.log(err);
  }
};

export {
  getAllSocialMedia,
  getCenterSocialMedia,
  AddSocialMedia,
  RemoveSocialMedia,
  updateSocialMedia,
};
