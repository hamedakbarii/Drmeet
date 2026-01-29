"use client";

import moment from "jalali-moment";
import { createContext, useContext, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";
import { getCenterAppointments } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { ICtxValue } from "./models";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { DayRange } from "@hassanmojab/react-modern-calendar-datepicker";
import { IGetCenterAppointmentsResponse } from "@/modules/dashboard/services/models/IGetCenterAppointmentsResponse";
import {
  AppointmentType,
  AppointmentTypeLabel,
  IAppointmentTypeLabel,
  User,
} from "@/constants/enums";

const AppointmentsCtx = createContext<ICtxValue | null>(null);

const AppointmentsProvider = ({ children }: { children: React.ReactNode }) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [appointmentsList, setAppointmentsList] =
    useState<IGetCenterAppointmentsResponse | null>(null);
  const [doctor, setDoctor] = useState<ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null>(null);
  const [patient, setPatient] = useState<ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  > | null>(null);
  const [appointmentType, setAppointmentType] = useState<
    ICustomAutoCompleteOptions<IAppointmentTypeLabel, AppointmentType>
  >({
    label: AppointmentTypeLabel[AppointmentType.DrMeet],
    value: AppointmentType.DrMeet,
  });
  const [date, setDate] = useState<DayRange>({
    from: null,
    to: null,
  });
  const [pageNumber, setPageNumber] = useState(1);

  const { isPending: isLoading, onSubmit: getAppointments } =
    useAbortableCall<IGetCenterAppointmentsResponse | null>(
      async ({ signal }) => {
        const { hasAccess, message } = AccessControl(
          [User.Center],
          userInfo?.userRoles
        );

        if (!hasAccess) {
          console.error(message);
          return;
        }

        if (!appointmentType || !userInfo) return;

        const { from, to } = date;
        const From = from
          ? moment(
              `${from.year}/${from.month}/${from.day}`,
              "jYYYY/jMM/jDD"
            ).format("YYYY-M-D")
          : null;
        const UpTo = to
          ? moment(`${to.year}/${to.month}/${to.day}`, "jYYYY/jMM/jDD").format(
              "YYYY-M-D"
            )
          : null;

        const data = await getCenterAppointments(
          {
            AppointmentType: appointmentType.value,
            CenterId: userInfo.user.personalInfo.customId,
            DoctorId: doctor ? doctor.value : undefined,
            PatientId: patient ? patient.value : undefined,
            From: From ?? undefined,
            UpTo: UpTo ?? undefined,
            PageNumber: pageNumber,
            PageSize: 10,
          },
          { signal }
        );

        return data;
      },
      (data) => {
        if (!data) return null;

        setAppointmentsList(data);
      }
    );

  const value: ICtxValue = {
    states: {
      isLoading,
      appointmentsList,
      appointmentType,
      date,
      doctor,
      pageNumber,
      patient,
    },
    actions: {
      setAppointmentType,
      setDate,
      setDoctor,
      setPageNumber,
      setPatient,
    },
    handlers: {
      getAppointments,
    },
  };

  return <AppointmentsCtx value={value}> {children}</AppointmentsCtx>;
};

const useAppointmentsCtx = () => {
  const ctx = useContext(AppointmentsCtx);
  if (!ctx) {
    throw new Error(
      "AppointmentsCtx must be used within a ReservedTimesProvider"
    );
  }
  return ctx;
};

export { AppointmentsProvider, useAppointmentsCtx };
