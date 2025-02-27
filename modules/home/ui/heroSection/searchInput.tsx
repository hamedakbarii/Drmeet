"use client";

import { useCallback, useEffect, useReducer } from "react";
import { useRouter, usePathname } from "next/navigation";
import qs from "query-string";
import { MenuItem, Select } from "@mui/material";

import AutocompleteCustom from "@/components/ui/autoCompleteUI";

import useDebounce from "@/hooks/useDebounce";
import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";

import {
  allCitiesOptions,
  filterOptions,
  provinceOptions,
} from "@/constants/fakeData";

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

export const SearchInput = () => {
  const searchParams = useGetAllSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const searchedKey = Object.keys(searchParams);
  const searchedValue = Object.values(searchParams);

  const [state, dispatchFunc] = useReducer(disptachFunction, {
    categoryType: searchedKey[0] ?? "doctorName",
    inputValue: searchedValue[0] ?? "",
  });
  const debouncedValue = useDebounce(state);

  const renderSearchInput = useCallback(() => {
    switch (state.categoryType) {
      case "province":
        return (
          <AutocompleteCustom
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
      case "city":
        return (
          <AutocompleteCustom
            selectOption={allCitiesOptions}
            value={
              allCitiesOptions.find((p) => p.value === state.inputValue) ?? null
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
  }, [state]);

  useEffect(() => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          [state.categoryType]: state.inputValue,
        },
      },
      { skipEmptyString: true, skipNull: true }
    );

    router.push(url);
  }, [debouncedValue, router, pathname]);

  return (
    <div className="relative rounded-r-full overflow-hidden">
      <Select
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
  );
};
