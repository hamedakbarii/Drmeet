export interface IEditCenterLocationBody {
  centerId: number;
  location: {
    latitude: number;
    longitude: number;
  };
  cityId: number;
  region: string;
}
