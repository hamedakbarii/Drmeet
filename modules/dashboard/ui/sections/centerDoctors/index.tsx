"use client";

import { Actions } from "./actions";
import { Filter } from "./filter";
import { Table } from "./table";

export const CenterDoctorsSection = () => {
  return (
    <section className="h-full space-y-2">
      <div className="flex flex-1 flex-col-reverse sm:flex-row gap-2 sm:items-center justify-between pt-1">
        <Actions />
        <Filter />
      </div>
      <Table />
    </section>
  );
};
