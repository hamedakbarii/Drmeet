import { Filters } from "./filters";

export const FilterSection = () => {
  return (
    <section>
      <div className="border border-gray-300 rounded-sm shadow-xs w-full max-w-lg">
        <p className="font-semibold text-center p-2 text-slate-600">جستجو کنید</p>
        <Filters />
      </div>
    </section>
  );
};
