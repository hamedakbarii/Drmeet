export interface IEditCenterServicesBody {
  centerId: string;
  servicesDoctor: IServicesDoctor[];
}

type IServicesDoctor = {
  servicesAvailableId: string;
};
