import { Dispatch, SetStateAction } from "react";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IGetPatientMedicalFilesResponse } from "@/modules/dashboard/services/models/IGetPatientMedicalFilesResponse";

export type ICtxValue = {
  states: {
    isLoading: boolean;
    medicalFiles: IGetPatientMedicalFilesResponse | null;
    pageNumber: number;
    center: ICustomAutoCompleteOptions<string, number> | null;
    selectedRecord: IGetPatientMedicalFilesResponse["list"][number] | null;
    preview: boolean;
  };
  actions: {
    setIsLoading: Dispatch<SetStateAction<boolean>>;
    setCenter: Dispatch<
      SetStateAction<ICustomAutoCompleteOptions<string, number> | null>
    >;
    setPageNumber: Dispatch<SetStateAction<number>>;
    setSelectedRecord: Dispatch<
      SetStateAction<IGetPatientMedicalFilesResponse["list"][number] | null>
    >;
    setPreview: Dispatch<SetStateAction<boolean>>;
  };
  handlers: {
    getMedicalFiles: () => Promise<void>;
  };
};
