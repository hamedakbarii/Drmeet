import React from "react";
import { UserOpinionSlider } from "./components/userOpinionSlider";

export const PatientsOpinion = () => {
  return (
    <section className="mt-64 lg:mt-56 lg:p-64 lg:px-10 flex flex-col justify-center items-center space-y-3 mb-10 lg:mb-0">
      <h3
        className="px-4 py-2 rounded-sm inline-block font-bold text-sm lg:text-lg text-[#f97c2d]"
        style={{
          background:
            "repeating-linear-gradient(45deg, #fff5f0, #fff5f0 5px, #ffe3d6 5px, #ffe3d6 10px)",
        }}
      >
        نظرات بیماران
      </h3>

      <h2 className="text-2xl/snug lg:text-5xl/snug text-[#019CE3] font-bold text-center">
        ببینید بیماران
        <br />
        درباره ما چه می‌گویند
      </h2>

      <UserOpinionSlider />
    </section>
  );
};
