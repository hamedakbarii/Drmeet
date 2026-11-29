"use client";

import { useEffect, useMemo, useReducer, useState } from "react";
import { MenuItem, Select } from "@mui/material";

import { useStoreStaticData } from "@/hooks/useStoreStaticData";
import useDebounce from "@/hooks/useDebounce";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { getAvailableServicesSelectList } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { SearchResultModal } from "./searchResultModal";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
// import Link from "next/link";
import { useRouter } from "next/navigation";

enum ActionKind {
  CategoryType = "CategoryType",
  InputValue = "InputValue",
}
interface ActionType {
  type: ActionKind;
  payload: string;
}
interface InitialState {
  inputValue: string;
  categoryType: string;
}

const filterOptions = [
  {
    label: "نام پزشک",
    value: "name",
  },
  {
    label: "مرکز",
    value: "centerId",
  },
  {
    label: "استان",
    value: "provinceId",
  },
  {
    label: "شهر",
    value: "cityId",
  },
  {
    label: "تخصص",
    value: "expertiseId",
  },
  {
    label: "خدمت",
    value: "serviceName",
  },
] as const;

const disptachFunction = (state: InitialState, action: ActionType) => {
  const { type, payload } = action;
  switch (type) {
    case ActionKind.CategoryType:
      return { inputValue: "", categoryType: payload };
    case ActionKind.InputValue:
      return { categoryType: state.categoryType, inputValue: payload };
    default:
      return state;
  }
};

const SearchInput = () => {
  const data = useAppLocalStorageStore((s) => s.data);
  const { getCenterList, getProvincesList, getExpertisesData, getCitiesList } =
    useStoreStaticData();
  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);
  const [provinceOptions, setProvinceOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);
  const [cityOptions, setCityOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);
  const [serviceOptions, setServiceOptions] = useState<
    ICustomAutoCompleteOptions<string, string>[]
  >([]);

  const router = useRouter();

  const loadCenterOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getCenterList(params, signal);

    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id,
      picture: d.picture?.startsWith("/") ? d.picture : null,
    }));

    setCenterOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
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
      value: d.id,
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
      value: d.id,
    }));

    setCityOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  const loadServiceOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getAvailableServicesSelectList(
      {
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal },
    );

    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id.toString(),
    }));

    setServiceOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  const expertisesOptions = useMemo(() => {
    if (!data.expertises) return [];

    const options = data.expertises.map((e) => ({
      label: e.name,
      value: e.id.toString(),
    }));

    return options;
  }, [data.expertises]);

  const [state, dispatchFunc] = useReducer(disptachFunction, {
    categoryType: filterOptions[0].value,
    inputValue: "",
  });

  const debouncedValue = useDebounce(state.inputValue, 800);

  const renderSearchInput = () => {
    switch (state.categoryType) {
      case "centerId":
        return (
          <AutocompleteCustom
            key={state.categoryType}
            aria-label="center-select"
            selectOption={centerOptions}
            value={
              centerOptions.find(
                (p) => p.value.toString() === state.inputValue,
              ) ?? null
            }
            onChange={(o) => {
              if (o) {
                router.push(`/centers/${o.value}`);
              }

              dispatchFunc({
                type: ActionKind.InputValue,
                payload: o ? o.value.toString() : "",
              });
            }}
            className="!w-full !rounded-md !pr-[130px] !m-0 !p-0 !text-base !font-medium !bg-white !border-2 !border-gray-200 !text-gray-100 focus:!outline-none placeholder:!text-base"
            onLoadMore={loadCenterOptions}
          />
        );
      case "provinceId":
        return (
          <AutocompleteCustom
            key={state.categoryType}
            aria-label="province-select"
            onLoadMore={loadProvinceOptions}
            selectOption={provinceOptions}
            value={
              provinceOptions.find(
                (p) => p.value.toString() === state.inputValue,
              ) ?? null
            }
            onChange={(o) =>
              dispatchFunc({
                type: ActionKind.InputValue,
                payload: o ? o.value.toString() : "",
              })
            }
            className="!w-full !rounded-md !pr-[130px] !m-0 !p-0 !text-base !font-medium !bg-white !border-2 !border-gray-200 !text-gray-100 focus:!outline-none placeholder:!text-base"
          />
        );
      case "cityId":
        return (
          <AutocompleteCustom
            key={state.categoryType}
            aria-label="city-select"
            onLoadMore={loadCityOptions}
            selectOption={cityOptions}
            value={
              cityOptions.find(
                (p) => p.value.toString() === state.inputValue,
              ) ?? null
            }
            onChange={(o) => {
              if (o) {
                router.push(`/centers?cityId=${o.value}`);
              }

              dispatchFunc({
                type: ActionKind.InputValue,
                payload: o ? o.value.toString() : "",
              });
            }}
            className="!w-full !rounded-md !pr-[130px] !m-0 !p-0 !text-base !font-medium !bg-white !border-2 !border-gray-200 !text-gray-100 focus:!outline-none placeholder:!text-base"
          />
        );
      case "expertiseId":
        return (
          <AutocompleteCustom
            key={state.categoryType}
            aria-label="expertise-select"
            selectOption={expertisesOptions}
            value={
              expertisesOptions.find((p) => p.value === state.inputValue) ??
              null
            }
            onChange={(o) => {
              if (o) {
                router.push(`/doctors?expertiseId=${o.value}`);
              }

              dispatchFunc({
                type: ActionKind.InputValue,
                payload: o ? o.value : "",
              });
            }}
            className="!w-full !rounded-md !pr-[130px] !m-0 !p-0 !text-base !font-medium !bg-white !border-2 !border-gray-200 !text-gray-100 focus:!outline-none placeholder:!text-base"
          />
        );
      case "serviceName":
        return (
          <AutocompleteCustom
            key={state.categoryType}
            aria-label="service-select"
            selectOption={serviceOptions}
            value={
              serviceOptions.find((o) => o.label === state.inputValue) ?? null
            }
            onChange={(o) => {
              dispatchFunc({
                type: ActionKind.InputValue,
                payload: o ? o.label : "",
              });
            }}
            className="!w-full !rounded-md !pr-[130px] !m-0 !p-0 !text-base !font-medium !bg-white !border-2 !border-gray-200 !text-gray-100 focus:!outline-none placeholder:!text-base"
            onLoadMore={loadServiceOptions}
          />
        );
      default:
        return (
          <input
            aria-label="search-input"
            className="w-full rounded-md pr-[140px] py-2 text-base font-medium bg-white border-2 border-gray-200 text-gray-600 focus:outline-none placeholder:text-base"
            placeholder="جستجو کنید..."
            value={state.inputValue}
            onChange={(e) =>
              dispatchFunc({
                type: ActionKind.InputValue,
                payload: e.target.value,
              })
            }
          />
        );
    }
  };

  useEffect(() => {
    if (!data.expertises) getExpertisesData();
  }, []);

  const params = useMemo(() => {
    if (!!!state.inputValue) return null;

    switch (state.categoryType) {
      case "cityId":
        return {
          cityId: debouncedValue,
        };
      case "expertiseId":
        return {
          expertiseId: debouncedValue,
        };
      case "centerId":
        return {
          centerId: debouncedValue,
        };
      case "serviceName":
        return {
          q: debouncedValue,
        };

      default:
        return {
          q: debouncedValue,
        };
    }
  }, [debouncedValue]);

  return (
    <div className="relative">
      <div className="relative rounded-r-full overflow-hidden">
        <Select
          aria-label="category-select"
          className="!absolute right-0 !h-full !bg-gray-100 !w-full !max-w-[130px] !text-center !text-slate-500"
          value={state.categoryType}
          onChange={(e) =>
            dispatchFunc({
              type: ActionKind.CategoryType,
              payload: e.target.value,
            })
          }
          sx={{ ".MuiOutlinedInput-notchedOutline": { borderStyle: "none" } }}
        >
          {filterOptions.map((o) => (
            <MenuItem key={o.value} value={o.value}>
              {o.label}
            </MenuItem>
          ))}
        </Select>

        {renderSearchInput()}
      </div>
      {params ? (
        <SearchResultModal params={params} categoryType={state.categoryType} />
      ) : null}
    </div>
  );
};

export default SearchInput;
