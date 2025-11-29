import { Filter } from "./filter";
import { Table } from "./table";

export const CenterCustomizationSection = () => {
  return (
    <section className="space-y-1 h-full">
      <Filter />
      <Table />
    </section>
  );
};
