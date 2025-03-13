import { Summary } from "@/modules/dashboard/ui/components/summary";
import { PatientAppointments } from "@/modules/dashboard/ui/components/patientAppointments";

export const ProfileSection = () => {
  return (
    <div className=" space-y-5">
      {/* Info Cards section */}
      <section className="w-full">
        <Summary />
      </section>
      <section className="w-full">
        <PatientAppointments />
      </section>
    </div>
  );
};
