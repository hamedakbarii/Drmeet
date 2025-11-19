import { Filter } from "./filter";
import { Table } from "./table";

export const PatientVitalSignsSection = () => {
  return (
    <section className="space-y-1 h-full py-2">
      <Filter />
      <Table />
    </section>
  );
};
