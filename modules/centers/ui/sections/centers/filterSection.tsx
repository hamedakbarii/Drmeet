"use client";

import qs from "query-string";
import { useLayoutEffect, useReducer, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { InputAdornment } from "@mui/material";

import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";
import { useStoreStaticData } from "@/hooks/useStoreStaticData";
import { cn } from "@/lib/cn";
import { getInsurnacesSelectList } from "@/common/services";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

const initialState = {
  q: "",
  insuranceId: "",
  provinceId: "",
  cityId: "",
  centerType: "",
};

enum ActionKind {
  Q = "q",
  Insurance = "Insurance",
  Province = "provinceId",
  City = "cityId",
  CenterType = "centerType",
  Reset = "reset",
}

interface actionType {
  type: ActionKind;
  payload: string;
}

const dispatchFunction = (state: typeof initialState, action: actionType) => {
  const { type, payload } = action;

  switch (type) {
    case ActionKind.Q:
      return { ...state, q: payload as string };
    case ActionKind.Insurance:
      return { ...state, insuranceId: payload as string };
    case ActionKind.Province:
      return { ...state, provinceId: payload as string };
    case ActionKind.City:
      return { ...state, cityId: payload as string };
    case ActionKind.CenterType:
      return { ...state, centerType: payload as string };

    case ActionKind.Reset:
      return { ...initialState };

    default:
      return state;
  }
};

export const FilterSection = () => {
  const router = useRouter();
  const pathname = usePathname();
  const allSearchParams = useGetAllSearchParams();
  const { getCitiesList, getProvincesList, getCenterTypeList } =
    useStoreStaticData();
  const [isPending, startTransition] = useTransition();

  const [state, dispatch] = useReducer(dispatchFunction, initialState);
  const [provinceOptions, setProvinceOptions] = useState<
    ICustomAutoCompleteOptions<string, string>[]
  >([]);
  const [cityOptions, setCityOptions] = useState<
    ICustomAutoCompleteOptions<string, string>[]
  >([]);
  const [centerTypeOptions, setCenterTypeOptions] = useState<
    ICustomAutoCompleteOptions<string, string>[]
  >([]);
  const [insuranceOptions, setInsuranceOptions] = useState<
    ICustomAutoCompleteOptions<string, string, never, string | null>[]
  >([]);

  const loadInsuranceOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getInsurnacesSelectList(
      {
        Q: params.searchedValue,
        IsBaseInsurance: true,
        PageNumber: params.PageNumber,
        PageSize: 50,
      },
      { signal },
    );

    if (!data) return;

    const options = data.list.map((item) => ({
      label: item.name,
      value: item.id.toString(),
      picture: item.picture?.startsWith("/") ? item.picture : null,
    }));

    setInsuranceOptions((prev) =>
      params.PageNumber === 1 ? [...options] : [...prev, ...options],
    );

    return data;
  };

  const loadProvinceOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getProvincesList(params, signal);

    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id.toString(),
    }));

    setProvinceOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  const loadCityOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getCitiesList(params, signal);

    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id.toString(),
    }));

    setCityOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  const loadCenterTypeOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getCenterTypeList(params, signal);

    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id.toString(),
    }));

    setCenterTypeOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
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

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    startTransition(() => {
      const url = qs.stringifyUrl(
        {
          url: pathname,
          query: {
            ...state,
          },
        },
        {
          skipEmptyString: true,
          skipNull: true,
          arrayFormat: "comma",
        },
      );

      router.push(url);
      router.refresh();
    });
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
      router.push(url);
    });
  };

  useLayoutEffect(() => {
    syncStateWithSearchParams();
  }, []);

  return (
    <form
      onSubmit={handleSearch}
      className="w-full min-h-[820px] space-y-2 border border-gray-300 rounded-lg shadow-xs max-w-md lg:overflow-hidden py-2"
    >
      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">نام مرکز</span>
        <TextFieldUI
          disabled={isPending}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <ICONS.Search />
              </InputAdornment>
            ),
          }}
          className="w-3/4 border border-gray-300 pr-2 rounded-lg"
          placeholder="جستجو بر اساس نام مرکز"
          value={state.q ?? ""}
          onChange={(v) => dispatch({ type: ActionKind.Q, payload: v })}
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">بیمه</span>
        <AutocompleteCustom
          disabled={isPending}
          onLoadMore={loadInsuranceOptions}
          selectOption={insuranceOptions}
          className="w-3/4"
          placeholder="بیمه"
          value={
            insuranceOptions.find((p) => p.value === state.insuranceId) ?? null
          }
          onChange={(o) =>
            dispatch({ type: ActionKind.Insurance, payload: o ? o.value : "" })
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">استان</span>
        <AutocompleteCustom
          disabled={isPending}
          onLoadMore={loadProvinceOptions}
          selectOption={provinceOptions}
          className="w-3/4"
          placeholder="استان"
          value={
            provinceOptions.find((p) => p.value === state.provinceId) ?? null
          }
          onChange={(o) =>
            dispatch({ type: ActionKind.Province, payload: o ? o.value : "" })
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">شهر</span>
        <AutocompleteCustom
          disabled={isPending}
          onLoadMore={loadCityOptions}
          selectOption={cityOptions}
          className="w-3/4"
          placeholder="شهر"
          value={cityOptions.find((p) => p.value === state.cityId) ?? null}
          onChange={(o) =>
            dispatch({ type: ActionKind.City, payload: o ? o.value : "" })
          }
          size="small"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">نوع مرکز</span>
        <AutocompleteCustom
          disabled={isPending}
          onLoadMore={loadCenterTypeOptions}
          selectOption={centerTypeOptions}
          className="w-3/4"
          placeholder="نوع مرکز"
          value={
            centerTypeOptions.find((p) => p.value === state.centerType) ?? null
          }
          onChange={(o) =>
            dispatch({ type: ActionKind.CenterType, payload: o ? o.value : "" })
          }
          size="small"
        />
      </div>

      <div className="w-full flex items-center justify-center px-4 gap-3">
        <ButtonUI
          disabled={isPending}
          type="submit"
          color="primary"
          endIcon={<ICONS.Search className="size-5" />}
          className="w-full max-w-xs !text-base !bg-primary"
        >
          جستجو
        </ButtonUI>
        <ButtonUI
          disabled={isPending}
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
