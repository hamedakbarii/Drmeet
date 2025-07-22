"use client";

import { useLayoutEffect, useMemo, useReducer, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import qs from "query-string";
import {
  Checkbox,
  FormControlLabel,
  InputAdornment,
  Skeleton,
  Slider,
} from "@mui/material";

import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";
import { cn } from "@/lib/cn";
import sessionStorageUtils from "@/lib/sessionStorageUtils";

import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { ICONS } from "@/constants/icons";
import { contactType, genders } from "@/constants/fakeData";
import { IGetDoctorsFiltersResponse } from "@/modules/doctors/services/models/IGetDoctorsFiltersResponse";

const initialState = {
  name: "",
  provinceId: "",
  cityId: "",
  expertiseId: "",
  serviceId: "",
  // academicDegree: "",
  // department: "",
  gender: "",
  // acceptInsurance: null as boolean | null,
  // visitInfants: null as boolean | null,
  workDays: null as string[] | null,
  score: "",
  // maximumGrade: "",
  // minimumTariff: null as boolean | null,
};

enum ActionKind {
  Name = "name",
  ProvinceId = "provinceId",
  CityId = "cityId",
  ExpertiseId = "expertiseId",
  ServiceId = "serviceId",
  // AcademicDegree = "academicDegree",
  // Department = "department",
  Gender = "gender",
  // AcceptInsurance = "acceptInsurance",
  // VisitInfants = "visitInfants",
  WorkDays = "workDays",
  Score = "score",
  // MaximumGrade = "maximumGrade",
  // MinimumTariff = "minimumTariff",
  Reset = "reset",
}

interface actionType {
  type: ActionKind;
  payload: string | string[] | boolean;
}

interface FilterSectionProps {
  filters: IGetDoctorsFiltersResponse | null;
}

const dispatchFunction = (state: typeof initialState, action: actionType) => {
  const { type, payload } = action;

  switch (type) {
    case ActionKind.Name:
      return { ...state, name: payload as string };

    case ActionKind.ProvinceId: {
      if (!!!payload)
        return { ...state, provinceId: payload as string, cityId: "" };

      return { ...state, provinceId: payload as string };
    }

    case ActionKind.CityId:
      return { ...state, cityId: payload as string };

    case ActionKind.ExpertiseId:
      return { ...state, expertiseId: payload as string };

    case ActionKind.ServiceId:
      return { ...state, serviceId: payload as string };

    // case ActionKind.AcademicDegree:
    //   return { ...state, academicDegree: payload as string };

    // case ActionKind.Department:
    //   return { ...state, department: payload as string };

    case ActionKind.Gender:
      return { ...state, gender: payload as string };

    // case ActionKind.AcceptInsurance:
    //   return { ...state, acceptInsurance: payload as boolean };

    // case ActionKind.VisitInfants:
    //   return { ...state, visitInfants: payload as boolean };

    case ActionKind.WorkDays:
      return { ...state, workDays: payload as string[] };

    case ActionKind.Score:
      return { ...state, score: payload as string };

    // case ActionKind.MaximumGrade:
    //   return { ...state, maximumGrade: payload as string };

    // case ActionKind.MinimumTariff:
    //   return { ...state, minimumTariff: payload as boolean };

    case ActionKind.Reset:
      return { ...initialState };

    default:
      return state;
  }
};

const FilterSection = ({ filters }: FilterSectionProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const allSearchParams = useGetAllSearchParams();

  const [state, dispatch] = useReducer(dispatchFunction, initialState);
  const [showContactType, setShowContactType] = useState<boolean>(false);

  const expertiseOptions = useMemo(() => {
    if (!filters) return [];

    return filters.expertises.map((p) => ({
      label: p.name,
      value: p.id.toString(),
    }));
  }, [filters]);

  const provinceOptions = useMemo(() => {
    if (!filters) return [];

    return filters.province.map((p) => ({
      label: p.name,
      value: p.id.toString(),
    }));
  }, [filters]);

  const citiesOptions = useMemo(() => {
    if (!filters) return [];

    const selectedProvince = filters.province.find(
      (p) => p.id === state.provinceId
    );

    if (!selectedProvince) return [];

    return selectedProvince.cities.map((c) => ({
      label: c.name,
      value: c.id.toString(),
    }));
  }, [state.provinceId]);

  const workDaysOptions = useMemo(() => {
    if (!filters) return [];

    return filters.days.map((d) => ({ label: d.name, value: d.id.toString() }));
  }, [filters]);

  const servicesOptions = useMemo(() => {
    if (!filters) return [];

    return filters.services.map((d) => ({
      label: d.name,
      value: d.id.toString(),
    }));
  }, [filters]);

  const handleSearchQuery = () => {
    const clearProvince = !!!state.provinceId;
    // const isMinimumTariff = type === ActionKind.MinimumTariff;
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          ...state,
          // [type]: [isMinimumTariff && !!!value ? null : value],
          [clearProvince ? ActionKind.CityId : ""]: null,
        },
      },
      {
        skipEmptyString: true,
        skipNull: true,
        arrayFormat: "comma",
      }
    );

    sessionStorageUtils.setItem("persistentScroll", window.scrollY.toString());
    router.push(url);
    router.refresh();
  };

  const syncStateWithSearchParams = () => {
    for (const key in allSearchParams) {
      let correctValue: any = allSearchParams[key];

      if (["true", "false"].includes(correctValue))
        correctValue = correctValue === "true";

      if (key === "workDays") correctValue = allSearchParams[key].split(",");

      dispatch({ type: key as ActionKind, payload: correctValue });
    }
  };

  const handleWorkDayClick = (workDay: string) => {
    if (!state.workDays)
      return dispatch({ type: ActionKind.WorkDays, payload: [workDay] });

    if (state.workDays.includes(workDay)) {
      const workDays = [...state.workDays];
      const filteredWorkDays = workDays.filter((w) => w !== workDay);

      if (!!filteredWorkDays.length)
        return dispatch({
          type: ActionKind.WorkDays,
          payload: filteredWorkDays,
        });

      return dispatch({ type: ActionKind.WorkDays, payload: "" });
    }

    const workDays = [...state.workDays, workDay];
    return dispatch({ type: ActionKind.WorkDays, payload: workDays });
  };

  const handleReset = () => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
      },
      {
        skipEmptyString: true,
        skipNull: true,
        arrayFormat: "comma",
      }
    );

    dispatch({ type: ActionKind.Reset, payload: "" });
    sessionStorageUtils.removeItem("persistentScroll");
    router.push(url);
  };

  useLayoutEffect(() => {
    syncStateWithSearchParams();
  }, []);

  return (
    <div className="w-full min-h-[820px] space-y-2 border border-gray-300 rounded-lg shadow-xs max-w-md lg:overflow-hidden pb-2 lg:pb-0">
      <div className="flex items-center justify-between">
        <ButtonUI
          onClick={() => setShowContactType(false)}
          className={cn(
            "!flex-1/2 text-gray-50 !bg-green-600/60 hover:!bg-green-600 !rounded-none !text-[15px] !shadow-none",
            !showContactType && "!bg-green-600"
          )}
        >
          نوبت دهی
        </ButtonUI>
        <ButtonUI
          onClick={() => setShowContactType(true)}
          className={cn(
            "!flex-1/2 text-gray-50 !bg-primary/60 hover:!bg-primary !rounded-none !text-[15px] !shadow-none",
            showContactType && "!bg-primary"
          )}
        >
          مشاوره آنلاین
        </ButtonUI>
      </div>
      {showContactType && (
        <div className="flex items-center justify-center gap-5 my-2">
          {contactType.slice(1).map((c) => (
            // TODO: Add Functionality to contactType select
            <ButtonUI
              key={c.label}
              onClick={() => {}}
              className="!bg-gray-50 !text-slate-700 "
            >
              {c.label}
            </ButtonUI>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">نام پزشک</span>
        <TextFieldUI
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <ICONS.Search />
              </InputAdornment>
            ),
          }}
          className="w-3/4 border border-gray-300 pr-2 rounded-lg"
          placeholder="جستجو بر اساس نام پزشک"
          value={state.name ?? ""}
          onChange={(v) => dispatch({ type: ActionKind.Name, payload: v })}
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">تخصص</span>
        <AutocompleteCustom
          className="w-3/4"
          selectOption={expertiseOptions}
          placeholder="تخصص مورد نظر خود را انتخاب کنید"
          value={
            expertiseOptions.find((e) => e.value === state.expertiseId) ?? null
          }
          onChange={
            (option) =>
              dispatch({
                type: ActionKind.ExpertiseId,
                payload: option ? option.value : "",
              })

            // handleSearchQuery(ActionKind.ExpertiseId, option ? option.value : "")
          }
          size="small"
        />
      </div>

      <div className="flex items-start justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">روزهای کاری</span>

        <div className="w-3/4 flex flex-wrap items-center justify-start gap-2">
          {workDaysOptions.map((g) => (
            <ButtonUI
              key={g.value}
              onClick={() => handleWorkDayClick(g.value)}
              className={cn(
                "!bg-white !text-slate-600 hover:!bg-primary hover:!text-gray-50  !text-sm",
                state.workDays?.includes(g.value) && "!bg-primary !text-gray-50"
              )}
            >
              {g.label}
            </ButtonUI>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">استان</span>
        <AutocompleteCustom
          placeholder="استان مورد نظر خود را انتخاب کنید"
          className="w-3/4"
          selectOption={provinceOptions}
          value={
            provinceOptions.find((p) => p.value === state.provinceId) ?? null
          }
          onChange={
            (option) =>
              dispatch({
                type: ActionKind.ProvinceId,
                payload: option ? option.value : "",
              })
            // handleSearchQuery(ActionKind.ProvinceId, option ? option.value : "")
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">شهر</span>
        <AutocompleteCustom
          disabled={!!!state.provinceId && !!!allSearchParams["city"]}
          className="w-3/4"
          selectOption={citiesOptions}
          placeholder="شهر مورد نظر خود را انتخاب کنید"
          value={citiesOptions.find((c) => c.value === state.cityId) ?? null}
          onChange={
            (option) =>
              dispatch({
                type: ActionKind.CityId,
                payload: option ? option.value : "",
              })
            // handleSearchQuery(ActionKind.City, option ? option.value : "")
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">خدمت</span>
        <AutocompleteCustom
          className="w-3/4"
          selectOption={servicesOptions}
          placeholder="خدمت مورد نظر خود را انتخاب کنید"
          value={
            servicesOptions.find((c) => c.value === state.serviceId) ?? null
          }
          onChange={
            (option) =>
              dispatch({
                type: ActionKind.ServiceId,
                payload: option ? option.value : "",
              })
            // handleSearchQuery(ActionKind.City, option ? option.value : "")
          }
          size="small"
        />
      </div>

      {/* <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">درجه علمی</span>
        <AutocompleteCustom
          className="w-3/4"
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
      </div> */}

      {/* <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">نوع مرکز</span>
        <AutocompleteCustom
          className="w-3/4"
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
      </div> */}

      <div className="flex items-center justify-between px-2 text-slate-600">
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
                  onChange={
                    (_, cheked) =>
                      dispatch({
                        type: ActionKind.Gender,
                        payload: cheked ? g.value : "",
                      })
                    // handleSearchQuery(ActionKind.Gender, cheked ? g.value : "")
                  }
                />
              }
            />
          ))}
        </div>
      </div>

      {/* <div className="flex items-center justify-between px-2 text-slate-600">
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
      </div> */}

      {/* <div className="flex items-center justify-between px-2 text-slate-600">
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
      </div> */}

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">میزان محبوبیت</span>
        <div className="w-3/4 pr-2">
          <Slider
            valueLabelDisplay="auto"
            value={+state.score}
            onChange={
              (_, v) =>
                dispatch({
                  type: ActionKind.Score,
                  payload: !!v ? v.toString() : "",
                })
              // handleSearchQuery(ActionKind.Score, !!v ? v : "")
            }
          />
        </div>
      </div>

      {/* <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">بیشترین امتیاز</span>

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

      <div className="flex items-center justify-between px-2 text-slate-600">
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
      </div> */}

      <div className="w-full flex items-center justify-center px-4 gap-3">
        <ButtonUI
          type="button"
          endIcon={<ICONS.Search className="size-5" />}
          className="!bg-primary-dark hover:!bg-primary-dark/80 w-full max-w-xs !text-base"
          onClick={handleSearchQuery}
        >
          جستجو
        </ButtonUI>
        <ButtonUI
          type="button"
          endIcon={<ICONS.Refresh className="size-5" />}
          className="!bg-secondary-dark hover:!bg-secondary-dark/80 w-full max-w-xs !text-base"
          onClick={handleReset}
        >
          بازنشانی
        </ButtonUI>
      </div>
    </div>
  );
};

export const FilterSectionSkeleton = () => (
  <div className="w-full min-h-[820px] space-y-2 border border-gray-300 rounded-lg shadow-xs max-w-md lg:overflow-hidden pb-2 lg:pb-0">
    <div className="flex items-center justify-between">
      <Skeleton
        variant="rectangular"
        className="!w-1/2 border-l border-l-gray-300 !h-8.5"
      />
      <Skeleton variant="rectangular" className="!w-1/2 !h-8.5" />
    </div>
    <div className="flex items-center justify-between px-2 text-slate-600">
      <Skeleton variant="rectangular" className="!w-12 !h-6 rounded-sm" />
      <Skeleton variant="rectangular" className="!w-80 !h-10 rounded-sm" />
    </div>

    <div className="flex items-center justify-between px-2 text-slate-600">
      <Skeleton variant="rectangular" className="!w-12 !h-6 rounded-sm" />
      <Skeleton variant="rectangular" className="!w-80 !h-10 rounded-sm" />
    </div>

    <div className="flex items-start justify-between px-2 text-slate-600">
      <Skeleton variant="rectangular" className="!w-16 !h-6 rounded-sm" />

      <div className="w-3/4 flex flex-wrap items-center justify-start gap-2">
        {Array.from({ length: 7 }).map((_, index) => (
          <Skeleton
            key={index}
            variant="rectangular"
            className="!w-16 !h-7.5 rounded-sm"
          />
        ))}
      </div>
    </div>

    <div className="flex items-center justify-between px-2 text-slate-600">
      <Skeleton variant="rectangular" className="!w-8 !h-6 rounded-sm" />
      <Skeleton variant="rectangular" className="!w-80 !h-10 rounded-sm" />
    </div>

    <div className="flex items-center justify-between px-2 text-slate-600">
      <Skeleton variant="rectangular" className="!w-8 !h-6 rounded-sm" />
      <Skeleton variant="rectangular" className="!w-80 !h-10 rounded-sm" />
    </div>

    <div className="flex items-center justify-between px-2 text-slate-600">
      <Skeleton variant="rectangular" className="!w-10 !h-6 rounded-sm" />
      <Skeleton variant="rectangular" className="!w-80 !h-10 rounded-sm" />
    </div>

    <div className="flex items-center justify-between px-2 text-slate-600">
      <Skeleton variant="rectangular" className="!w-11 !h-6 rounded-sm" />

      <div className="w-3/4 flex items-center gap-1">
        <Skeleton variant="rectangular" className="!w-[57px] !h-8 rounded-sm" />
        <Skeleton variant="rectangular" className="!w-[57px] !h-8 rounded-sm" />
      </div>
    </div>

    <div className="flex items-center justify-between px-2 text-slate-600">
      <Skeleton variant="rectangular" className="!w-[86px] !h-6 rounded-sm" />
      <div className="w-3/4 pr-2">
        <Skeleton variant="rectangular" className="!w-full !h-8 rounded-sm" />
      </div>
    </div>

    <div className="w-full flex items-center justify-center gap-3">
      <Skeleton variant="rectangular" className="!w-[200px] !h-8 !rounded-sm" />
      <Skeleton variant="rectangular" className="!w-[200px] !h-8 !rounded-sm" />
    </div>
  </div>
);

export default FilterSection;
