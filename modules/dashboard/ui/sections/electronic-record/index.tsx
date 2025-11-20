import { Content } from "./content";
import { Filter } from "./filter";

export const ElectronicRecordSection = () => {
  return (
    <section className="space-y-1 py-2">
      <Filter />
      <Content />
    </section>
  );
};
