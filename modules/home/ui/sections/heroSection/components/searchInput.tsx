"use client";

import { useEffect, useMemo, useReducer } from "react";
import { MenuItem, Select } from "@mui/material";

import { getExpertises, getIranProvinces } from "@/common/services";
import useDebounce from "@/hooks/useDebounce";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { SearchResultModal } from "./searchResultModal";

import { filterOptions } from "@/constants/fakeData";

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
  const { data, dispatchExpertises, dispatchProvinces } =
    useAppLocalStorageStore((s) => s);

  const provinceOptions = useMemo(() => {
    if (!data.provinces) return [];

    const options = data.provinces.map((p) => ({
      label: p.name,
      value: p.id.toString(),
    }));
    return options;
  }, [data.provinces]);
  const cityOptions = useMemo(() => {
    if (!data.provinces) return [];

    const options = data.provinces
      .flatMap((p) => p.cities)
      .map((c) => ({
        label: c.name,
        value: c.id.toString(),
      }));

    return options;
  }, [data.provinces]);
  const expertisesOptions = useMemo(() => {
    if (!data.expertises) return [];

    const options = data.expertises.map((e) => ({
      label: e.name,
      value: e.id.toString(),
    }));

    return options;
  }, [data.expertises]);

  const [state, dispatchFunc] = useReducer(disptachFunction, {
    categoryType: "doctorName",
    inputValue: "",
  });

  const getData = async () => {
    if (!data.provinces) {
      const provincesResponse = await getIranProvinces();
      if (!provincesResponse) return;

      const { data } = provincesResponse;

      dispatchProvinces(data);
    }

    if (!data.expertises) {
      const expertisesResponse = await getExpertises();
      if (!expertisesResponse) return;

      const { data } = expertisesResponse;

      dispatchExpertises(data);
    }
  };

  const debouncedValue = useDebounce(state.inputValue, 800);

  const renderSearchInput = () => {
    switch (state.categoryType) {
      case "provinceId":
        return (
          <AutocompleteCustom
            aria-label="province-select"
            selectOption={provinceOptions}
            value={
              provinceOptions.find((p) => p.value === state.inputValue) ?? null
            }
            onChange={(o) =>
              dispatchFunc({
                type: ActionKind.InputValue,
                payload: o ? o.value : "",
              })
            }
            className="!w-full !rounded-md !pr-[130px] !m-0 !p-0 !text-base !font-medium !bg-white !border-2 !border-gray-200 !text-gray-100 focus:!outline-none placeholder:!text-base"
          />
        );
      case "cityId":
        return (
          <AutocompleteCustom
            aria-label="city-select"
            selectOption={cityOptions}
            value={
              cityOptions.find((p) => p.value === state.inputValue) ?? null
            }
            onChange={(o) =>
              dispatchFunc({
                type: ActionKind.InputValue,
                payload: o ? o.value : "",
              })
            }
            className="!w-full !rounded-md !pr-[130px] !m-0 !p-0 !text-base !font-medium !bg-white !border-2 !border-gray-200 !text-gray-100 focus:!outline-none placeholder:!text-base"
          />
        );
      case "expertiseId":
        return (
          <AutocompleteCustom
            aria-label="expertise-select"
            selectOption={expertisesOptions}
            value={
              expertisesOptions.find((p) => p.value === state.inputValue) ??
              null
            }
            onChange={(o) =>
              dispatchFunc({
                type: ActionKind.InputValue,
                payload: o ? o.value : "",
              })
            }
            className="!w-full !rounded-md !pr-[130px] !m-0 !p-0 !text-base !font-medium !bg-white !border-2 !border-gray-200 !text-gray-100 focus:!outline-none placeholder:!text-base"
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
    getData();
  }, []);

  const params = useMemo(() => {
    if (!!!state.inputValue) return null;

    return {
      [state.categoryType !== "cityId" ? "q" : state.categoryType]:
        debouncedValue,
    };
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
      {params ? <SearchResultModal params={params} /> : null}
    </div>
  );
};

export default SearchInput;
