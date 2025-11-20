import { PatientAllergiesTable } from "./patientAllergiesTable";
import { PatientDiseasesTable } from "./patientDiseasesTable";
import { PatientVitalSignsTable } from "./patientVitalSignsTable";

import { ICONS } from "@/constants/icons";

export const Content = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-9">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 w-full pr-2">
          <ICONS.Allergy className="size-4" />
          <p className="text-sm">تاریخچه آلرژی</p>
        </div>

        <PatientAllergiesTable />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-2 w-full pr-2">
          <ICONS.MedicalHistory className="size-4" />
          <p className="text-sm">سوابق پزشکی</p>
        </div>
        <PatientDiseasesTable />
      </div>

      <div className="col-span-1 md:col-span-2 space-y-1.5">
        <div className="flex items-center gap-2 w-full pr-2">
          <ICONS.HeartPulse className="size-4" />
          <p className="text-sm">سوابق سلامت</p>
        </div>
        <PatientVitalSignsTable />
      </div>
    </div>
  );
};
