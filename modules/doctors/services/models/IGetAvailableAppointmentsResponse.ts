export interface IGetAvailableAppointmentsResponse {
  id: string;
  dayName: string;
  date: string;
  freeTimes: IFreeTime[];
}

type IFreeTime = {
  id: string;
  time: string;
};
