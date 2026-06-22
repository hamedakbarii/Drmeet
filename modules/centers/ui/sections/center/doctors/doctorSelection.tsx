"use client";

import qs from "query-string";
import { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

interface DoctorSelectionProps {
  centerDoctorOptions: ICustomAutoCompleteOptions<
    string,
    number,
    never,
    string | null
  >[];
  selectedDoctorId?: string;
}

const SELECTED_DOCTOR_QUERY_KEY = "doctorId";

export const DoctorSelection = ({
  centerDoctorOptions,
  selectedDoctorId,
}: DoctorSelectionProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleChange = (doctorId: string | null) => {
    startTransition(() => {
      const url = qs.stringifyUrl(
        {
          url: pathname,
          query: {
            [SELECTED_DOCTOR_QUERY_KEY]:
              selectedDoctorId === doctorId ? null : doctorId,
          },
        },
        {
          skipNull: true,
          skipEmptyString: true,
        }
      );
      router.replace(url, { scroll: false });
    });
  };

  return (
    <div className="relative w-full flex flex-1 items-center gap-3 border border-gray-200 rounded-sm p-2">
      <p className="text-sm w-full max-w-fit">پزشک انتخاب شده :</p>
      <AutocompleteCustom
        disabled={isPending}
        fullWidth
        placeholder="پزشکان مرکز"
        selectOption={centerDoctorOptions}
        value={
          centerDoctorOptions.find(
            (d) => d.value === Number(selectedDoctorId)
          ) || null
        }
        onChange={(o) => handleChange(o ? o.value.toString() : null)}
      />
    </div>
  );
};
