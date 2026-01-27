export interface IEditCenterPictureBody {
  centerId: number;
  mainPicture?: string;
  mainPictureExtension?: string;
  picture: {
    picture: string;
    pictureExtension: string;
    pictureType: number;
  }[];
}
