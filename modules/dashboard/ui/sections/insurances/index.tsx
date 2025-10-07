import { Actions } from "./actions";
import { Filter } from "./filter";
import { Table } from "./table";

// TODO: Recheck the impletement
export const InsurancesSection = () => {
  return (
    <section className="space-y-2 w-full h-full">
      <div className="flex flex-1 flex-col-reverse sm:flex-row gap-2 sm:items-center justify-between pt-1">
        <Actions />
        <Filter />
      </div>
      <Table />
    </section>
  );
};
