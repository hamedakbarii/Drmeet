"use client";

import { useMemo, useReducer, useState } from "react";
import { InputAdornment } from "@mui/material";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import qs from "query-string";

import { ButtonUiKit } from "@/components/ui/buttonUI";

import { ICONS } from "@/constants/icons";
import AutocompleteCustom from "@/components/ui/autoCompleteUI";
import { TextFieldUI } from "@/components/ui/textFieldUI";

const provinceOptions = [
  {
    label: "مازندران",
    value: "Mazandaran",
  },
];

const initialState = {
  doctorName: "",
  province: "",
  city: "",
  expertise: null as number | null,
  serviceName: "",
  knowledgeBase: "",
  department: null as number | null,
  gender: null as number | null,
  acceptInsurance: null as number | null,
  visitInfants: null as number | null,
  workDays: null as string | string[] | null,
  popularityGrade: null as number | null,
  maximumGrade: null as number | null,
  minimumTariff: null as boolean | null,
};

enum ActionKind {
  DoctorName = "doctorName",
  Province = "province",
  City = "city",
  Expertise = "expertise",
  ServiceName = "serviceName",
  KnowledgeBase = "knowledgeBase",
  Department = "department",
  Gender = "gender",
  AcceptInsurance = "acceptInsurance",
  VisitInfants = "visitInfants",
  WorkDays = "workDays",
  PopularityGrade = "popularityGrade",
  MaximumGrade = "maximumGrade",
  MinimumTariff = "minimumTariff",
}

interface actionType {
  type: ActionKind;
  payload: any;
}

const dispatchFunction = (state: typeof initialState, action: actionType) => {
  const { type, payload } = action;

  switch (type) {
    case ActionKind.DoctorName:
      return { ...state, doctorName: payload };

    case ActionKind.Province:
      return { ...state, province: payload };

    case ActionKind.City:
      return { ...state, city: payload };

    case ActionKind.Expertise:
      return { ...state, expertise: payload };

    case ActionKind.ServiceName:
      return { ...state, serviceName: payload };

    case ActionKind.KnowledgeBase:
      return { ...state, knowledgeBase: payload };

    case ActionKind.Department:
      return { ...state, department: payload };

    case ActionKind.Gender:
      return { ...state, gender: payload };

    case ActionKind.AcceptInsurance:
      return { ...state, acceptInsurance: payload };

    case ActionKind.VisitInfants:
      return { ...state, visitInfants: payload };

    case ActionKind.WorkDays:
      return { ...state, workDays: payload };

    case ActionKind.PopularityGrade:
      return { ...state, popularityGrade: payload };

    case ActionKind.MaximumGrade:
      return { ...state, maximumGrade: payload };

    case ActionKind.MinimumTariff:
      return { ...state, minimumTariff: payload };

    default:
      throw new Error("Invalid Type");
  }
};

export const Filters = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const searchedDoctor = searchParams.get("DoctorName");

  const [state, dispatch] = useReducer(dispatchFunction, {
    ...initialState,
    doctorName: searchedDoctor ?? "",
  });
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);

  const handleSearchQuery = (type: ActionKind, value: any) => {
    timerId && clearTimeout(timerId);

    const tId = setTimeout(() => {
      const url = qs.stringifyUrl(
        {
          url: pathname,
          query: {
            ...state,
            [type]: value,
          },
        },
        { skipEmptyString: true, skipNull: true }
      );

      router.push(url);
    }, 700);

    setTimerId(tId);

    dispatch({ type, payload: value });
  };

  const selectedProvince = useMemo(
    () => provinceOptions.find((p) => p.value === state.province),
    [provinceOptions, state.province]
  );

  return (
    <>
      <div className="flex items-center justify-between">
        <ButtonUiKit
          onClick={() => {}}
          className="!flex-1/2 text-gray-50 !bg-green-600 hover:!bg-green-500 !rounded-none !text-[15px] !font-semibold"
        >
          نوبت دهی
        </ButtonUiKit>
        <ButtonUiKit
          onClick={() => {}}
          className="!flex-1/2 text-gray-50 !bg-primary hover:!bg-primary/80 !rounded-none !text-[15px] !font-semibold"
        >
          مشاوره آنلاین
        </ButtonUiKit>
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">نام پزشک</span>
        <TextFieldUI
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <ICONS.Search />
              </InputAdornment>
            ),
          }}
          className="!bg-gray-100 w-3/4 border border-gray-300 pr-2 rounded-lg"
          placeholder="جستجو بر اساس نام پزشک"
          value={state.doctorName ?? ""}
          onChange={(v) => handleSearchQuery(ActionKind.DoctorName, v)}
        />
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">استان</span>
        <AutocompleteCustom
          className="!bg-gray-100 w-3/4"
          selectOption={provinceOptions}
          label="استان"
          value={selectedProvince ?? null}
          onChange={(option) =>
            handleSearchQuery(ActionKind.Province, option ? option.value : null)
          }
        />
      </div>
    </>
  );
};
