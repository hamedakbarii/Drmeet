"use client"

import { Actions } from "./actions";
import { Table } from "./table";

export const DoctorBlogsSection = () => {
  return (
    <section className="w-full h-full space-y-2">
      <Actions />
      <Table />
    </section>
  );
};
