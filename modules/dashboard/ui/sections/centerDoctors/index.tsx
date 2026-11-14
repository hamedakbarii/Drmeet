import { Actions } from "./actions";
import { Filter } from "./filter";
import { Table } from "./table";

export const CenterDoctorsSection = () => {
  return (
    <section className="h-full flex flex-col gap-2 min-h-0">
      <div className="flex flex-none flex-col-reverse sm:flex-row gap-2 sm:items-center justify-between pt-1">
        <Actions />
        <Filter />
      </div>

      <div className="flex-1 min-h-0">
        <Table />
      </div>
    </section>
  );
};
