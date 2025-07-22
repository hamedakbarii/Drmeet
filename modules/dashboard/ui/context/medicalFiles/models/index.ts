import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetPatientMedicalFilesResponse } from "@/modules/dashboard/services/models/IGetPatientMedicalFilesResponse";

export type ICtxValue = {
  states: {
    isLoading: boolean;
    medicalFiles: IGetPatientMedicalFilesResponse | null;
    pageNumber: number;
    center: ICustomAutoCompleteOptions | null;
  };
  actions: {
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    setCenter: React.Dispatch<
    React.SetStateAction<ICustomAutoCompleteOptions | null>
    >;
    setPageNumber: React.Dispatch<React.SetStateAction<number>>;
  };
  handlers: {
    getMedicalFiles: () => Promise<void>;
  };
};
