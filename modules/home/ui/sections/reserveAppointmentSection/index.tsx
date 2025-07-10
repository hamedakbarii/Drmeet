import React from "react";
import { ReserveAppointmentForm } from "./components/reserveAppointmentForm";

export const ReserveAppointmentSection = () => {
  return (
    <div className="bg-[#d4d3d3] p-4 flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-44">
      <h2 className="text-4xl text-center">
        با خدمات پزشکی آنلاین
        <br />
        سلامتی خود را تضمین کنید
      </h2>

        <ReserveAppointmentForm />

    </div>
  );
};
