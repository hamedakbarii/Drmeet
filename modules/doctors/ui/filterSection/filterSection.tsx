"use client";

import { useLayoutEffect, useMemo, useReducer, useState } from "react";
import {
  Checkbox,
  FormControlLabel,
  InputAdornment,
  Slider,
  Switch,
} from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import qs from "query-string";

import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";
import { cn } from "@/lib/cn";

import { ButtonUiKit } from "@/components/ui/buttonUI";
import AutocompleteCustom from "@/components/ui/autoCompleteUI";
import { TextFieldUI } from "@/components/ui/textFieldUI";

import { ICONS } from "@/constants/icons";
import {
  academicDegrees,
  contactType,
  departments,
  expertises,
  Gender,
  provinces,
  weekDays,
} from "@/constants/fakeData";

const provinceOptions = provinces.map((p) => ({
  label: p.name,
  value: p.id.toString(),
}));

const expertiseOptions = expertises.map((e) => ({
  label: e.title,
  value: e.id.toString(),
}));

const departmentOptions = departments.map((d) => ({
  label: d.title,
  value: d.id.toString(),
}));

const academicDegreeOptions = academicDegrees.map((a) => ({
  label: a.title,
  value: a.id.toString(),
}));

const genders = [
  {
    label: "آقا",
    value: Gender.Male.toString(),
  },
  {
    label: "خانم",
    value: Gender.Female.toString(),
  },
];

const yesNo = [
  {
    label: "بله",
    value: true,
  },
  {
    label: "خیر",
    value: false,
  },
];

const initialState = {
  doctorName: "",
  province: "",
  city: "",
  expertise: "",
  serviceName: "",
  academicDegree: "",
  department: "",
  gender: "",
  acceptInsurance: null as boolean | null,
  visitInfants: null as boolean | null,
  workDays: null as string[] | null,
  popularityGrade: "",
  maximumGrade: "",
  minimumTariff: null as boolean | null,
};

enum ActionKind {
  DoctorName = "doctorName",
  Province = "province",
  City = "city",
  Expertise = "expertise",
  ServiceName = "serviceName",
  AcademicDegree = "academicDegree",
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
  payload: string | string[] | boolean;
}

const dispatchFunction = (state: typeof initialState, action: actionType) => {
  const { type, payload } = action;

  switch (type) {
    case ActionKind.DoctorName:
      return { ...state, doctorName: payload as string };

    case ActionKind.Province: {
      if (!!!payload)
        return { ...state, province: payload as string, city: "" };

      return { ...state, province: payload as string };
    }

    case ActionKind.City:
      return { ...state, city: payload as string };

    case ActionKind.Expertise:
      return { ...state, expertise: payload as string };

    case ActionKind.ServiceName:
      return { ...state, serviceName: payload as string };

    case ActionKind.AcademicDegree:
      return { ...state, academicDegree: payload as string };

    case ActionKind.Department:
      return { ...state, department: payload as string };

    case ActionKind.Gender:
      return { ...state, gender: payload as string };

    case ActionKind.AcceptInsurance:
      return { ...state, acceptInsurance: payload as boolean };

    case ActionKind.VisitInfants:
      return { ...state, visitInfants: payload as boolean };

    case ActionKind.WorkDays:
      return { ...state, workDays: payload as string[] };

    case ActionKind.PopularityGrade:
      return { ...state, popularityGrade: payload as string };

    case ActionKind.MaximumGrade:
      return { ...state, maximumGrade: payload as string };

    case ActionKind.MinimumTariff:
      return { ...state, minimumTariff: payload as boolean };

    default:
      throw new Error("Invalid Type");
  }
};

export const FilterSection = () => {
  const pathname = usePathname();
  const router = useRouter();
  const allSeachParams = useGetAllSearchParams();

  const [state, dispatch] = useReducer(dispatchFunction, initialState);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
  const [showContactType, setShowContactType] = useState<boolean>(false);

  const citiesOptions = useMemo(() => {
    const selectedProvince = provinces.find((p) => p.id === +state.province);
    if (!selectedProvince) return [];

    return selectedProvince.cities.map((c) => ({
      label: c.name,
      value: c.id.toString(),
    }));
  }, [state.province]);

  const handleSearchQuery = (type: ActionKind, value: any) => {
    timerId && clearTimeout(timerId);

    const tId = setTimeout(() => {
      const clearProvince = type === ActionKind.Province && !!!value;
      const isMinimumTariff = type === ActionKind.MinimumTariff;
      const url = qs.stringifyUrl(
        {
          url: pathname,
          query: {
            ...state,
            [type]: [isMinimumTariff && !!!value ? null : value],
            [clearProvince ? ActionKind.City : ""]: null,
          },
        },
        {
          skipEmptyString: true,
          skipNull: true,
          arrayFormat: "comma",
        }
      );

      router.push(url);
    }, 700);

    setTimerId(tId);

    dispatch({ type, payload: value });
  };

  const syncStateWithSearchParams = () => {
    for (const key in allSeachParams) {
      let correctValue: any = allSeachParams[key];

      if (["true", "false"].includes(allSeachParams[key]))
        correctValue = allSeachParams[key] === "true";

      if (key === "workDays") correctValue = allSeachParams[key].split(",");

      dispatch({ type: key as ActionKind, payload: correctValue });
    }
  };

  const handleWorkDayClick = (workDay: string) => {
    if (!state.workDays)
      return handleSearchQuery(ActionKind.WorkDays, [workDay]);

    if (state.workDays.includes(workDay)) {
      const workDays = [...state.workDays];
      const filteredWorkDays = workDays.filter((w) => w !== workDay);

      if (!!filteredWorkDays.length)
        return handleSearchQuery(ActionKind.WorkDays, filteredWorkDays);
      else return handleSearchQuery(ActionKind.WorkDays, null);
    }

    const workDays = [...state.workDays, workDay];
    return handleSearchQuery(ActionKind.WorkDays, workDays);
  };

  useLayoutEffect(() => {
    syncStateWithSearchParams();
  }, []);

  return (
    <section className="w-full h-[900px] space-y-0.5 border border-gray-300 rounded-lg shadow-xs max-w-lg overflow-hidden">
      <div className="flex items-center justify-between">
        <ButtonUiKit
          onClick={() => setShowContactType(false)}
          className={cn(
            "!flex-1/2 text-gray-50 !bg-green-600/60 hover:!bg-green-600 !rounded-none !text-[15px]",
            !showContactType && "!bg-green-600"
          )}
        >
          نوبت دهی
        </ButtonUiKit>
        <ButtonUiKit
          onClick={() => setShowContactType(true)}
          className={cn(
            "!flex-1/2 text-gray-50 !bg-primary/60 hover:!bg-primary !rounded-none !text-[15px]",
            showContactType && "!bg-primary"
          )}
        >
          مشاوره آنلاین
        </ButtonUiKit>
      </div>
      {showContactType && (
        <div className="flex items-center justify-center gap-5 mt-1.5 mb-0.5">
          {contactType.map((c) => (
            // TODO: Add Functionality to contactType select
            <ButtonUiKit
              key={c.label}
              onClick={() => {}}
              className="!bg-gray-200 !text-slate-700 "
            >
              {c.label}
            </ButtonUiKit>
          ))}
        </div>
      )}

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
          size="small"
        />
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">استان</span>
        <AutocompleteCustom
          className="!bg-gray-100 w-3/4"
          selectOption={provinceOptions}
          value={
            provinceOptions.find((p) => p.value === state.province) ?? null
          }
          onChange={(option) =>
            handleSearchQuery(ActionKind.Province, option ? option.value : "")
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">شهر</span>
        <AutocompleteCustom
          disabled={!!!state.province}
          className="!bg-gray-100 w-3/4 disabled:!bg-black"
          selectOption={citiesOptions}
          placeholder="شهر مورد نظر خود را انتخاب کنید"
          value={citiesOptions.find((c) => c.value === state.city) ?? null}
          onChange={(option) =>
            handleSearchQuery(ActionKind.City, option ? option.value : "")
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">تخصص</span>
        <AutocompleteCustom
          className="!bg-gray-100 w-3/4"
          selectOption={expertiseOptions}
          placeholder="تخصص مورد نظر خود را انتخاب کنید"
          value={
            expertiseOptions.find((e) => e.value === state.expertise) ?? null
          }
          onChange={(option) =>
            handleSearchQuery(ActionKind.Expertise, option ? option.value : "")
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">خدمت</span>
        <TextFieldUI
          className="!bg-gray-100 w-3/4 border border-gray-300 pr-2 rounded-lg"
          value={state.serviceName ?? ""}
          onChange={(v) => handleSearchQuery(ActionKind.ServiceName, v)}
          size="small"
        />
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">درجه علمی</span>
        <AutocompleteCustom
          className="!bg-gray-100 w-3/4"
          selectOption={academicDegreeOptions}
          value={
            academicDegreeOptions.find(
              (a) => a.value === state.academicDegree
            ) ?? null
          }
          onChange={(option) =>
            handleSearchQuery(
              ActionKind.AcademicDegree,
              option ? option.value : ""
            )
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">نوع مرکز</span>
        <AutocompleteCustom
          className="!bg-gray-100 w-3/4"
          selectOption={departmentOptions}
          placeholder="نوع مرکز مورد نظر خود را انتخاب کنید"
          value={
            departmentOptions.find((e) => e.value === state.department) ?? null
          }
          onChange={(option) =>
            handleSearchQuery(ActionKind.Department, option ? option.value : "")
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">جنسیت</span>

        <div className="w-3/4">
          {genders.map((g) => (
            <FormControlLabel
              key={g.label}
              label={g.label}
              control={
                <Checkbox
                  size="small"
                  checked={state.gender === g.value}
                  onChange={(_, cheked) =>
                    handleSearchQuery(ActionKind.Gender, cheked ? g.value : "")
                  }
                />
              }
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">پذیرش بیمه</span>

        <div className="w-3/4">
          {yesNo.map((g) => (
            <FormControlLabel
              key={g.label}
              label={g.label}
              control={
                <Checkbox
                  size="small"
                  checked={state.acceptInsurance === g.value}
                  onChange={(_, cheked) =>
                    handleSearchQuery(
                      ActionKind.AcceptInsurance,
                      cheked ? g.value : ""
                    )
                  }
                />
              }
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">پذیرش اطفال</span>

        <div className="w-3/4">
          {yesNo.map((g) => (
            <FormControlLabel
              key={g.label}
              label={g.label}
              control={
                <Checkbox
                  size="small"
                  checked={state.visitInfants === g.value}
                  onChange={(_, cheked) =>
                    handleSearchQuery(
                      ActionKind.VisitInfants,
                      cheked ? g.value : ""
                    )
                  }
                />
              }
            />
          ))}
        </div>
      </div>

      <div className="flex items-start justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">روزهای کاری</span>

        <div className="w-3/4 flex flex-wrap items-center justify-start gap-2">
          {weekDays.map((g) => (
            <ButtonUiKit
              key={g.value}
              onClick={() => handleWorkDayClick(g.value)}
              className={cn(
                "!bg-gray-200 !text-slate-600 hover:!bg-primary hover:!text-gray-50  !text-sm",
                state.workDays?.includes(g.value) && "!bg-primary !text-gray-50"
              )}
            >
              {g.label}
            </ButtonUiKit>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">میزان محبوبیت</span>
        <div className="w-3/4 pr-2">
          <Slider
            valueLabelDisplay="auto"
            value={+state.popularityGrade}
            onChange={(_, v) =>
              handleSearchQuery(ActionKind.PopularityGrade, !!v ? v : "")
            }
          />
        </div>
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">میزان محبوبیت</span>

        <div className="w-3/4 pr-2">
          <Slider
            valueLabelDisplay="auto"
            value={+state.maximumGrade}
            onChange={(_, v) =>
              handleSearchQuery(ActionKind.MaximumGrade, !!v ? v : "")
            }
          />
        </div>
      </div>

      <div className="flex items-center justify-between p-2 text-slate-600">
        <span className="font-semibold text-sm">کمترین تعرفه</span>

        <div className="w-[77.5%]">
          <Switch
            checked={state.minimumTariff ?? false}
            onChange={(_, checked) =>
              handleSearchQuery(
                ActionKind.MinimumTariff,
                !!checked ? checked : null
              )
            }
          />
        </div>
      </div>

      {/* <div className="w-full flex items-center justify-center">
          <ButtonUiKit
            type="button"
            endIcon={<ICONS.Search className="size-5" />}
            className="!bg-primary w-full max-w-[150px] !text-base "
          >
            جستجو
          </ButtonUiKit>
        </div> */}
    </section>
  );
};
