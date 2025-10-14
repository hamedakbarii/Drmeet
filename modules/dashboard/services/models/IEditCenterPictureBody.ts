export interface IEditCenterPictureBody {
  centerId: number;
  mainPicture: string;
  picture: {
    picture: string;
    pictureType: string;
  }[];
}
