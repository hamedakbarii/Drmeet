import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetPatientReservedTimesResponse } from "@/modules/dashboard/services/models/IGetPatientReservedTimesResponse";

export type ICtxValue = {
  states: {
    isLoading: boolean;
    reservedTimes: IGetPatientReservedTimesResponse | null;
    pageNumber: number;
    center: ICustomAutoCompleteOptions<string, string> | null;
  };
  actions: {
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    setCenter: React.Dispatch<
      React.SetStateAction<ICustomAutoCompleteOptions<string, string> | null>
    >;
    setPageNumber: React.Dispatch<React.SetStateAction<number>>;
  };
  handlers: {
    getReservedTimes: () => Promise<void>;
  };
};
