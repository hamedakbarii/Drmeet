import { User } from "@/constants/enums";

export interface IGetCenterPicturesResponse {
  userType: User;
  user: {
    mainPicture: string | null;
    picture: IPicture[];
  };
}

type IPicture = {
  picture: string;
  pictureExtension: string;
  pictureType: string;
};
