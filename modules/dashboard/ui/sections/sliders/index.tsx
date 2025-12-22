import { getUserType } from "@/app/_actions/getUserType";

import { Actions as DoctorActions } from "./doctor/actions";
import { Actions as CenterActions } from "./center/actions";
import { Table as DoctorTable } from "./doctor/table";
import { Table as CenterTable } from "./center/table";

import { User } from "@/constants/enums/user";
import {
  CenterSlidersProvider,
  DoctorSlidersProvider,
} from "../../context/sliders";

export const SlidersSection = async () => {
  const userType = await getUserType();

  switch (userType) {
    case User.Center:
      return (
        <section className="w-full h-full space-y-2">
          <CenterSlidersProvider>
            <CenterActions />
            <CenterTable />
          </CenterSlidersProvider>
        </section>
      );
    case User.Doctor:
      return (
        <section className="w-full h-full space-y-2">
          <DoctorSlidersProvider>
            <DoctorActions />
            <DoctorTable />
          </DoctorSlidersProvider>
        </section>
      );
  }
};
