export interface IEditCenterServicesBody {
  centerId: number;
  services: IServicesDoctor[];
}

type IServicesDoctor = {
  servicesAvailableId: number;
};
