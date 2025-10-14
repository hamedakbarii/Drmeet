import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetPatientMedicalFilesResponse } from "@/modules/dashboard/services/models/IGetPatientMedicalFilesResponse";

export type ICtxValue = {
  states: {
    isLoading: boolean;
    medicalFiles: IGetPatientMedicalFilesResponse | null;
    pageNumber: number;
    center: ICustomAutoCompleteOptions<string, number> | null;
    selectedRecord: IGetPatientMedicalFilesResponse["list"][number] | null;
  };
  actions: {
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
    setCenter: React.Dispatch<
      React.SetStateAction<ICustomAutoCompleteOptions<string, number> | null>
    >;
    setPageNumber: React.Dispatch<React.SetStateAction<number>>;
    setSelectedRecord: React.Dispatch<
      React.SetStateAction<
        IGetPatientMedicalFilesResponse["list"][number] | null
      >
    >;
  };
  handlers: {
    getMedicalFiles: () => Promise<void>;
  };
};
