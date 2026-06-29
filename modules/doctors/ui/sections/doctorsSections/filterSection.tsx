"use client";

import {
  useLayoutEffect,
  useMemo,
  useReducer,
  useState,
  useTransition,
} from "react";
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
import { getCenterSelectList } from "@/common/services";

import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { ICONS } from "@/constants/icons";
import { contactType, genders } from "@/constants/data";
import { IGetDoctorsFiltersResponse } from "@/modules/doctors/services/models/IGetDoctorsFiltersResponse";
import { ISelectListParams } from "@/constants/types";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

const initialState = {
  name: "",
  centerType: "",
  provinceId: "",
  centerId: "",
  cityId: "",
  expertiseId: "",
  serviceId: "",
  gender: "",
  workDays: null as string[] | null,
  score: "",
};

enum ActionKind {
  Name = "name",
  CenterType = "centerType",
  ProvinceId = "provinceId",
  CenterId = "centerId",
  CityId = "cityId",
  ExpertiseId = "expertiseId",
  ServiceId = "serviceId",
  Gender = "gender",
  WorkDays = "workDays",
  Score = "score",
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

    case ActionKind.CenterType:
      return { ...state, centerType: payload as string };

    case ActionKind.ProvinceId: {
      if (!!!payload)
        return { ...state, provinceId: payload as string, cityId: "" };

      return { ...state, provinceId: payload as string };
    }
    case ActionKind.CenterId: {
      return { ...state, centerId: payload as string };
    }

    case ActionKind.CityId:
      return { ...state, cityId: payload as string };

    case ActionKind.ExpertiseId:
      return { ...state, expertiseId: payload as string };

    case ActionKind.ServiceId:
      return { ...state, serviceId: payload as string };

    case ActionKind.Gender:
      return { ...state, gender: payload as string };

    case ActionKind.WorkDays:
      return { ...state, workDays: payload as string[] };

    case ActionKind.Score:
      return { ...state, score: payload as string };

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
  const [isPending, startTransition] = useTransition();

  const [state, dispatch] = useReducer(dispatchFunction, initialState);
  const [showContactType, setShowContactType] = useState<boolean>(false);
  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, string, never, string | null>[]
  >([]);

  const expertiseOptions = useMemo(() => {
    if (!filters) return [];

    return filters.expertises.map((p) => ({
      label: p.name,
      value: p.id.toString(),
    }));
  }, [filters]);

  const centerTypesOptions = useMemo(() => {
    if (!filters) return [];

    return filters.centerTypes.map((p) => ({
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
      (p) => p.id.toString() === state.provinceId,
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

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    startTransition(() => {
      const clearProvince = !!!state.provinceId;
      const url = qs.stringifyUrl(
        {
          url: pathname,
          query: {
            ...allSearchParams,
            ...state,
            [clearProvince ? ActionKind.CityId : ""]: null,
          },
        },
        {
          skipEmptyString: true,
          skipNull: true,
          arrayFormat: "comma",
        },
      );

      sessionStorageUtils.setItem(
        "persistentScroll",
        window.scrollY.toString(),
      );
      router.push(url);
      router.refresh();
    });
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

  const loadCenterOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getCenterSelectList(
      {
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal },
    );
    if (!data) return;

    const newOptions = data.list.map((item) => ({
      label: item.name,
      value: item.id.toString(),
      picture: item.picture?.startsWith("/") ? item.picture : null,
    }));

    setCenterOptions((prev) =>
      params.PageNumber === 1 ? newOptions : [...prev, ...newOptions],
    );

    return data;
  };

  const handleReset = () => {
    startTransition(() => {
      const url = qs.stringifyUrl(
        {
          url: pathname,
        },
        {
          skipEmptyString: true,
          skipNull: true,
          arrayFormat: "comma",
        },
      );

      dispatch({ type: ActionKind.Reset, payload: "" });
      sessionStorageUtils.removeItem("persistentScroll");
      router.push(url);
    });
  };

  useLayoutEffect(() => {
    syncStateWithSearchParams();
  }, []);

  const disabled = isPending;

  return (
    <form
      onSubmit={handleSearch}
      className="w-full min-h-[820px] space-y-2 border border-gray-300 rounded-lg shadow-xs max-w-md lg:overflow-hidden pb-2 lg:pb-0"
    >
      <div className="flex items-center justify-between">
        <ButtonUI
          disabled={disabled}
          onClick={() => setShowContactType(false)}
          className={cn(
            "!flex-1/2 text-gray-50 !bg-green-600/60 hover:!bg-green-600 disabled:!bg-gray-200 !rounded-none !text-[15px] !shadow-none",
            !showContactType && "!bg-green-600",
          )}
        >
          نوبت دهی
        </ButtonUI>
        <ButtonUI
          disabled={disabled}
          onClick={() => setShowContactType(true)}
          className={cn(
            "!flex-1/2 text-gray-50 !bg-primary/60 hover:!bg-primary disabled:!bg-gray-200 !rounded-none !text-[15px] !shadow-none",
            showContactType && "!bg-primary",
          )}
        >
          مشاوره آنلاین
        </ButtonUI>
      </div>
      {showContactType && (
        <div className="flex items-center justify-center gap-5 my-2">
          {contactType.slice(1).map((c) => (
            <ButtonUI
              disabled={disabled}
              key={c.label}
              onClick={() => {}}
              className="!bg-gray-50 !text-slate-700 disabled:!bg-gray-200"
            >
              {c.label}
            </ButtonUI>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">نام پزشک</span>
        <TextFieldUI
          disabled={disabled}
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
          disabled={disabled}
          className="w-3/4"
          selectOption={expertiseOptions}
          placeholder="تخصص مورد نظر خود را انتخاب کنید"
          value={
            expertiseOptions.find((e) => e.value === state.expertiseId) ?? null
          }
          onChange={(option) =>
            dispatch({
              type: ActionKind.ExpertiseId,
              payload: option ? option.value : "",
            })
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">مرکز</span>
        <AutocompleteCustom
          disabled={disabled}
          className="w-3/4"
          selectOption={centerOptions}
          placeholder="مرکز"
          value={
            centerOptions.find((o) => o.value.toString() === state.centerId) ??
            null
          }
          onChange={(option) =>
            dispatch({
              type: ActionKind.CenterId,
              payload: option ? option.value.toString() : "",
            })
          }
          onLoadMore={loadCenterOptions}
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">نوع مرکز</span>
        <AutocompleteCustom
          disabled={disabled}
          className="w-3/4"
          selectOption={centerTypesOptions}
          placeholder="تخصص مورد نظر خود را انتخاب کنید"
          value={
            centerTypesOptions.find((e) => e.value === state.centerType) ?? null
          }
          onChange={(option) =>
            dispatch({
              type: ActionKind.CenterType,
              payload: option ? option.value : "",
            })
          }
          size="small"
        />
      </div>

      <div className="flex items-start justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">روزهای کاری</span>

        <div className="w-3/4 flex flex-wrap items-center justify-start gap-2">
          {workDaysOptions.map((g) => (
            <ButtonUI
              disabled={disabled}
              key={g.value}
              onClick={() => handleWorkDayClick(g.value)}
              className={cn(
                "!bg-white !text-slate-600 hover:!bg-primary hover:!text-gray-50  !text-sm",
                state.workDays?.includes(g.value) &&
                  "!bg-primary !text-gray-50",
                isPending && "opacity-50",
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
          disabled={disabled}
          placeholder="استان مورد نظر خود را انتخاب کنید"
          className="w-3/4"
          selectOption={provinceOptions}
          value={
            provinceOptions.find((p) => p.value === state.provinceId) ?? null
          }
          onChange={(option) =>
            dispatch({
              type: ActionKind.ProvinceId,
              payload: option ? option.value : "",
            })
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">شهر</span>
        <AutocompleteCustom
          disabled={
            disabled || (!!!state.provinceId && !!!allSearchParams["city"])
          }
          className="w-3/4"
          selectOption={citiesOptions}
          placeholder="شهر مورد نظر خود را انتخاب کنید"
          value={citiesOptions.find((c) => c.value === state.cityId) ?? null}
          onChange={(option) =>
            dispatch({
              type: ActionKind.CityId,
              payload: option ? option.value : "",
            })
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">خدمت</span>
        <AutocompleteCustom
          disabled={disabled}
          className="w-3/4"
          selectOption={servicesOptions}
          placeholder="خدمت مورد نظر خود را انتخاب کنید"
          value={
            servicesOptions.find((c) => c.value === state.serviceId) ?? null
          }
          onChange={(option) =>
            dispatch({
              type: ActionKind.ServiceId,
              payload: option ? option.value : "",
            })
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">جنسیت</span>

        <div className="w-3/4">
          {genders.map((g) => (
            <FormControlLabel
              disabled={disabled}
              key={g.label}
              label={g.label}
              control={
                <Checkbox
                  size="small"
                  checked={state.gender === g.value}
                  onChange={(_, cheked) =>
                    dispatch({
                      type: ActionKind.Gender,
                      payload: cheked ? g.value : "",
                    })
                  }
                />
              }
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">میزان محبوبیت</span>
        <div className="w-3/4 pr-2">
          <Slider
            className="!text-primary"
            disabled={disabled}
            valueLabelDisplay="auto"
            value={+state.score}
            onChange={(_, v) =>
              dispatch({
                type: ActionKind.Score,
                payload: !!v ? v.toString() : "",
              })
            }
          />
        </div>
      </div>

      <div className="w-full flex items-center justify-center px-4 gap-3">
        <ButtonUI
          disabled={disabled}
          type="submit"
          endIcon={<ICONS.Search className="size-5" />}
          className="w-full max-w-xs !text-base !bg-primary"
        >
          جستجو
        </ButtonUI>
        <ButtonUI
          disabled={disabled}
          type="button"
          endIcon={
            <ICONS.Refresh
              className={cn("size-5", isPending && "animate-spin")}
            />
          }
          color="secondary"
          className="w-full max-w-xs !text-base"
          onClick={handleReset}
        >
          بازنشانی
        </ButtonUI>
      </div>
    </form>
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
