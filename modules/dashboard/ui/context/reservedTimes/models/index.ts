import { IGetPatientReservedTimesResponse } from "@/modules/dashboard/services/models/IGetPatientReservedTimesResponse";
import { DayRange } from "@hassanmojab/react-modern-calendar-datepicker";

export type ICtxValue = {
  states: {
    isLoading: boolean;
    reservedTimes: IGetPatientReservedTimesResponse | null;
    pageNumber: number;
    center: number | null;
    date: DayRange;
    doctorId: number | null;
  };
  actions: {
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    setCenter: React.Dispatch<React.SetStateAction<number | null>>;
    setPageNumber: React.Dispatch<React.SetStateAction<number>>;
    setDate: React.Dispatch<React.SetStateAction<DayRange>>;
    setDoctorId: React.Dispatch<React.SetStateAction<number | null>>;
  };
  handlers: {
    getReservedTimes: () => Promise<void>;
  };
};
