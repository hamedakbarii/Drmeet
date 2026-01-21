import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetPatientReceptionRecordByReceptionIdParams } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordByReceptionIdParams";
import { IGetPatientReceptionRecordByReceptionIdResponse } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordByReceptionIdResponse";
import { IGetPatientReceptionRecordResponse } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordResponse";
import { DayRange } from "@hassanmojab/react-modern-calendar-datepicker";

export type ICtxValue = {
  states: {
    isLoading: boolean;
    isSecondaryLoading: boolean;
    receptionRecords: IGetPatientReceptionRecordResponse | null;
    receptionDetails: IGetPatientReceptionRecordByReceptionIdResponse | null;
    selectedRecord: IGetPatientReceptionRecordResponse["list"][number] | null;
    pageNumber: number;
    center: ICustomAutoCompleteOptions<string, number> | null;
    date: DayRange;
  };
  actions: {
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    setIsSecondaryLoading: React.Dispatch<React.SetStateAction<boolean>>;
    setCenter: React.Dispatch<
      React.SetStateAction<ICustomAutoCompleteOptions<string, number> | null>
    >;
    setSelectedRecord: React.Dispatch<
      React.SetStateAction<
        IGetPatientReceptionRecordResponse["list"][number] | null
      >
    >;
    setPageNumber: React.Dispatch<React.SetStateAction<number>>;
    setReceptionDetails: React.Dispatch<
      React.SetStateAction<IGetPatientReceptionRecordByReceptionIdResponse | null>
    >;
    setDate: React.Dispatch<React.SetStateAction<DayRange>>;
  };
  handlers: {
    getReceptionRecords: () => Promise<void>;
    getReceptionRecordByReceptionId: (
      params: Omit<IGetPatientReceptionRecordByReceptionIdParams, "PatientId">
    ) => Promise<void>;
  };
};
