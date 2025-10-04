import { User } from "@/constants/enums/user";

export interface IGetCenterPicturesResponse {
  userType: User;
  user: {
    mainPicture: string | null;
    picture: IPicture[];
  };
}

type IPicture = {
  picture: string;
  pictureType: string;
};
