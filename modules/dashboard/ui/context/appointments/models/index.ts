import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { AppointmentType, IAppointmentTypeLabel } from "@/constants/enums";
import { IGetCenterAppointmentsResponse } from "@/modules/dashboard/services/models/IGetCenterAppointmentsResponse";
import { ICancelCenterAppointmentParams } from "@/modules/dashboard/services/models/ICancelCenterAppointmentParams";
import { DayRange } from "@hassanmojab/react-modern-calendar-datepicker";

export type ICtxValue = {
  states: {
    isLoading: boolean;
    appointmentsList: IGetCenterAppointmentsResponse | null;
    pageNumber: number;
    date: DayRange;
    appointmentType: ICustomAutoCompleteOptions<
      IAppointmentTypeLabel,
      AppointmentType
    >;
    patient: ICustomAutoCompleteOptions<
      string,
      number,
      never,
      string | null
    > | null;
    doctor: ICustomAutoCompleteOptions<
      string,
      number,
      never,
      string | null
    > | null;
  };
  actions: {
    setPageNumber: React.Dispatch<React.SetStateAction<number>>;
    setDate: React.Dispatch<React.SetStateAction<DayRange>>;
    setPatient: React.Dispatch<
      React.SetStateAction<ICustomAutoCompleteOptions<
        string,
        number,
        never,
        string | null
      > | null>
    >;
    setDoctor: React.Dispatch<
      React.SetStateAction<ICustomAutoCompleteOptions<
        string,
        number,
        never,
        string | null
      > | null>
    >;
    setAppointmentType: React.Dispatch<
      React.SetStateAction<
        ICustomAutoCompleteOptions<IAppointmentTypeLabel, AppointmentType>
      >
    >;
  };
  handlers: {
    getAppointments: (values: { isReset?: boolean }) => void;
    cancelAppointment: (
      params: ICancelCenterAppointmentParams,
    ) => Promise<void>;
  };
};
