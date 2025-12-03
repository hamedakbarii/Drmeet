"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Controller, useFormContext } from "react-hook-form";

import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { ICONS } from "@/constants/icons";
import { ReceiveTurnSchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import { getPatientSelectList } from "@/common/services";

interface PatientSelectionStageProps {
  handleNext: () => void;
}

export const PatientSelectionStage = ({
  handleNext,
}: PatientSelectionStageProps) => {
  // type ParsizFormSchema = z.infer<ReturnType<typeof ReceiveTurnSchema<true>>>;
  // type DefaultFormSchema = z.infer<ReturnType<typeof ReceiveTurnSchema<false>>>;
  // const router = useRouter();
  // const { control, watch } =
  //   useFormContext<ParsizFormSchema | DefaultFormSchema>();

  // const [patientOptions, setPatientOptions] = useState<
  //   ICustomAutoCompleteOptions<string, number>[]
  // >([]);

  // const onLoadPatients = async (
  //   params: ISelectListParams,
  //   signal?: AbortSignal
  // ) => {
  //   const data = await getPatientSelectList(
  //     {
  //       Name: params.searchedValue,
  //       PageNumber: params.PageNumber,
  //       PageSize: params.PageSize,
  //     },
  //     { signal }
  //   );
  //   if (!data) return;

  //   const staleOptions = [...patientOptions];
  //   const options = data.list.map((p) => ({ label: p.fullName, value: p.id }));
  //   const newPatientOptions =
  //     params.PageNumber === 1 ? options : [...staleOptions, ...options];

  //   setPatientOptions(newPatientOptions);

  //   return data;
  // };

  // const patientId = watch("patientId");
  // const isDisabled = !patientId;

  // return (
  //   <div className="relative h-full min-h-[715px] pt-10 flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-0 justify-center lg:justify-evenly">
  //     {/* Doctor Info Section */}
  //     <div className="flex items-start gap-2">
  //       <div className="relative size-24 rounded-full overflow-hidden">
  //         {/* <Image
  //           src={
  //             doctor.picture
  //               ? "data:image/png;base64," + doctor.picture
  //               : "/images/noProfile.png"
  //           }
  //           fill
  //           alt={doctor.fullName}
  //           className="object-center"
  //         /> */}
  //       </div>

  //       <div className="space-y-4 text-center">
  //         {/* <div className="space-y-1">
  //           <h3 className="text-xl font-semibold">{doctor.fullName}</h3>
  //           {doctor.expertiseName && (
  //             <small className="text-sm text-gray-400 block">
  //               {doctor.expertiseName}
  //             </small>
  //           )}
  //         </div> */}
  //         <ButtonUI
  //           onClick={() => router.back()}
  //           color="error"
  //           endIcon={<ICONS.Undo className="size-5" />}
  //           className="!text-center !text-sm !py-1.5 !px-4"
  //         >
  //           بازگشت
  //         </ButtonUI>
  //       </div>
  //     </div>

  //     {/* select Doctor Center */}
  //     <div className="w-full max-w-lg">
  //       <Controller
  //         name="patientId"
  //         control={control}
  //         render={({ field }) => (
  //           <AutocompleteCustom
  //             {...field}
  //             label="بیمار"
  //             selectOption={patientOptions}
  //             value={patientOptions.find((p) => p.value === patientId) || null}
  //             onChange={(o) => field.onChange(o ? o.value : null)}
  //             onLoadMore={onLoadPatients}
  //           />
  //         )}
  //       />
  //     </div>

  //     <ButtonUI
  //       disabled={isDisabled}
  //       className="!py-1 !absolute !bottom-0 !left-2"
  //       color="secondary"
  //       onClick={handleNext}
  //     >
  //       بعدی
  //     </ButtonUI>
  //   </div>
  // );
};
