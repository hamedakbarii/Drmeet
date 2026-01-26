import React from "react";
import { Filter } from "./filter";
import { Table } from "./table";

export const AppointmentsSection = () => {
  return (
    <section className="h-full py-2 space-y-1">
      <Filter />
      <Table />
    </section>
  );
};
