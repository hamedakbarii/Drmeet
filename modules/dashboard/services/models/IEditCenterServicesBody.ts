export interface IEditCenterServicesBody {
  centerId: number;
  servicesDoctor: IServicesDoctor[];
}

type IServicesDoctor = {
  servicesAvailableId: number;
};
