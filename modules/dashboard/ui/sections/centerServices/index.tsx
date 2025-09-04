"use client"

import { Filter } from "./filter";
import { Table } from "./table";

export const CenterServicesSection = () => {
  return (
    <section className="h-full space-y-2">
      <Filter />
      <Table />
    </section>
  );
};
