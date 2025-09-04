"use client";

import { Filter } from "./filter";
import { Table } from "./table";

interface InsurancesSectionProps {
  haveSelect?: boolean;
}

export const CenterInsurancesSection = ({ haveSelect }: InsurancesSectionProps) => {
  return (
    <section className="h-full space-y-2">
      <Filter />
      <Table haveSelect={haveSelect} />
    </section>
  );
};
