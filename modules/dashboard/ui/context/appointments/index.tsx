"use client";

import moment from "jalali-moment";
import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";
import {
  cancelCenterAppointment,
  getCenterAppointments,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { ICtxValue } from "./models";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import {
  DayRange,
  DayValue,
} from "@hassanmojab/react-modern-calendar-datepicker";
import { IGetCenterAppointmentsResponse } from "@/modules/dashboard/services/models/IGetCenterAppointmentsResponse";
import { ICancelCenterAppointmentParams } from "@/modules/dashboard/services/models/ICancelCenterAppointmentParams";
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
  const [createdDate, setCreatedDate] = useState<DayValue>(null);
  const [appointmentDate, setAppointmentDate] = useState<DayValue>(null);
  const [isPaid, setIsPaid] =
    useState<ICustomAutoCompleteOptions<string, boolean> | null>(null);
  const [pageNumber, setPageNumber] = useState(1);

  const { isPending: isLoading, onSubmit: getAppointments } = useAbortableCall(
    async (values: { isReset?: boolean }, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );

      if (!hasAccess) {
        console.error(message);
        return;
      }

      if (!appointmentType || !userInfo) return;

      const { isReset } = values;
      if (isReset) {
        setDoctor(null);
        setPatient(null);
        setDate({
          from: null,
          to: null,
        });
        setCreatedDate(null);
        setAppointmentDate(null);
        setIsPaid(null);
      }
      const { from, to } = date;
      const From = from
        ? moment(
            `${from.year}/${from.month}/${from.day}`,
            "jYYYY/jMM/jDD",
          ).format("YYYY-M-D")
        : null;
      const formatSingleDate = (day: DayValue) =>
          day
            ? moment(
                `${day.year}/${day.month}/${day.day}`,
                "jYYYY/jMM/jDD",
              ).format("YYYY-M-D")
            : null;
      const UpTo = to
        ? moment(`${to.year}/${to.month}/${to.day}`, "jYYYY/jMM/jDD").format(
            "YYYY-M-D",
          )
        : null;

      const data = await getCenterAppointments(
        {
          AppointmentType: appointmentType.value,
          CenterId: userInfo.user.personalInfo.customId,
          DoctorId: !isReset ? (doctor ? doctor.value : undefined) : undefined,
          PatientId: !isReset
            ? patient
              ? patient.value
              : undefined
            : undefined,
          From: !isReset ? (From ?? undefined) : undefined,
          UpTo: !isReset ? (UpTo ?? undefined) : undefined,
          CreatedDate: !isReset
            ? (formatSingleDate(createdDate) ?? undefined)
            : undefined,
          AppointmentDate: !isReset
            ? (formatSingleDate(appointmentDate) ?? undefined)
            : undefined,
          IsPaid: !isReset ? (isPaid ? isPaid.value : undefined) : undefined,
          PageNumber: !isReset ? pageNumber : 1,
          PageSize: 10,
        },
        { signal },
      );

      return data;
    },
    (data) => {
      if (!data) return null;

      setAppointmentsList(data);
    },
  );

  const { onSubmit: cancelAppointment } = useAbortableCall(
    async (params: ICancelCenterAppointmentParams, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );

      if (!hasAccess) {
        console.error(message);
        return;
      }

      return cancelCenterAppointment(params, { signal });
    },
    (res) => {
      toast.success(res?.message || "نوبت با موفقیت لغو شد");
      getAppointments({});
    },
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
      createdDate,
      appointmentDate,
      isPaid,
    },
    actions: {
      setAppointmentType,
      setDate,
      setCreatedDate,
      setAppointmentDate,
      setIsPaid,
      setDoctor,
      setPageNumber,
      setPatient,
    },
    handlers: {
      getAppointments,
      cancelAppointment,
    },
  };

  return <AppointmentsCtx value={value}> {children}</AppointmentsCtx>;
};

const useAppointmentsCtx = () => {
  const ctx = useContext(AppointmentsCtx);
  if (!ctx) {
    throw new Error(
      "AppointmentsCtx must be used within a ReservedTimesProvider",
    );
  }
  return ctx;
};

export { AppointmentsProvider, useAppointmentsCtx };
