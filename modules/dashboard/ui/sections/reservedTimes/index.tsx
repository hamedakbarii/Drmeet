import { Filter } from "./filter";
import { Table } from "./table";

export const ReservedTimesSection = () => {
  return (
    <section className="h-full py-2 space-y-1">
      <Filter />
      <Table />
    </section>
  );
};
