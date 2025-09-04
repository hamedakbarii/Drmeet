export interface IEditCenterPictureBody {
  centerId: string;
  mainPicture: string;
  picture: {
    picture: string;
    pictureType: string;
  }[];
}
