import { Actions } from "./actions";
import { Filter } from "./filter";
import { Tree } from "./tree";

export const FeedbackSection = () => {
  return (
    <section className="h-full space-y-5">
      <div className="flex flex-1 flex-col-reverse sm:flex-row gap-2 sm:items-center justify-between pt-1">
        <Actions />
        <Filter />
      </div>
      <Tree />
    </section>
  );
};
