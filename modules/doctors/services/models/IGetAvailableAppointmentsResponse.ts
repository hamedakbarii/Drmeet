export interface IGetAvailableAppointmentsResponse {
  id:number;
  dayName: string;
  date: string;
  freeTimes: IFreeTime[];
}

type IFreeTime = {
  id:number;
  time: string;
};
