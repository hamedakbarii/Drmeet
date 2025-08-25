import { Actions } from "./actions";
import { Filter } from "./filter";
import { Table } from "./table";

export const CenterServicesSection = () => {
  return (
    <section className="space-y-1 w-full h-full">
      <div className="flex flex-1 items-center justify-between">
        <Actions />
        <Filter />
      </div>
      <Table />
    </section>
  );
};
