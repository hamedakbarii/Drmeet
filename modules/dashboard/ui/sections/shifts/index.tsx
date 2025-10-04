import { redirect, RedirectType } from "next/navigation";

import { getUserType } from "@/app/_actions/getUserType";

import {
  CenterDoctorShiftsProvider,
  DoctorShiftsProvider,
} from "../../context/shifts";
import { DoctorShiftTable } from "./doctorShiftTable";
import { CenterDoctorShiftTable } from "./centerDoctorShiftTable";

import { User } from "@/constants/enums/user";

export const ShiftsSection = async () => {
  const userType = await getUserType();
  switch (userType) {
    case User.Center:
      return (
        <section className="w-full h-full">
          <CenterDoctorShiftsProvider>
            <CenterDoctorShiftTable />
          </CenterDoctorShiftsProvider>
        </section>
      );

    case User.Doctor:
      return (
        <section className="w-full h-full">
          <DoctorShiftsProvider>
            <DoctorShiftTable />
          </DoctorShiftsProvider>
        </section>
      );

    default:
      return redirect("/", RedirectType.replace);
  }
};
