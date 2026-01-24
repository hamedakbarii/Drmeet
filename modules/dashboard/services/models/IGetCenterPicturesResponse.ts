import { User } from "@/constants/enums";

export interface IGetCenterPicturesResponse {
  userType: User;
  user: {
    mainPicture: string | null;
    picture: IPicture[];
  };
}

type IPicture = {
  pictureId: number;
  picture: string;
  pictureType: string;
};
