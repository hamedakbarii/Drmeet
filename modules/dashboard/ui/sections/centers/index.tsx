import { Table } from "./table";
import { Filter } from "./filter";

export const CentersSection = () => {
  return (
    <section className="h-full py-2 space-y-1">
      <Filter />
      <Table />
    </section>
  );
};
