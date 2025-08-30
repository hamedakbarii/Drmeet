"use client";

import qs from "query-string";
import { useLayoutEffect, useReducer } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { ICONS } from "@/constants/icons";
import { InputAdornment } from "@mui/material";

const initialState = {
  q: "",
};

enum ActionKind {
  Q = "q",
  Reset = "reset",
}

interface actionType {
  type: ActionKind;
  payload: string | string[] | boolean;
}

const dispatchFunction = (state: typeof initialState, action: actionType) => {
  const { type, payload } = action;

  switch (type) {
    case ActionKind.Q:
      return { ...state, name: payload as string };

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

  const [state, dispatch] = useReducer(dispatchFunction, initialState);

  const syncStateWithSearchParams = () => {
    for (const key in allSearchParams) {
      let correctValue: any = allSearchParams[key];

      if (["true", "false"].includes(correctValue))
        correctValue = correctValue === "true";

      if (key === "workDays") correctValue = allSearchParams[key].split(",");

      dispatch({ type: key as ActionKind, payload: correctValue });
    }
  };

  const handleSearchQuery = () => {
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
      }
    );

    router.push(url);
    router.refresh();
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
    router.push(url);
  };

  useLayoutEffect(() => {
    syncStateWithSearchParams();
  }, []);

  return (
    <div className="w-full min-h-[820px] space-y-2 border border-gray-300 rounded-lg shadow-xs max-w-md lg:overflow-hidden py-2">
      <div className="flex items-center justify-between px-2 text-slate-600">
        <span className="font-semibold text-sm">نام مرکز</span>
        <TextFieldUI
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
