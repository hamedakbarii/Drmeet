"use client";

import { Fragment, ReactNode, useCallback, useEffect, useState } from "react";
import {
  Autocomplete,
  AutocompleteClasses,
  BaseTextFieldProps,
  FilterOptionsState,
} from "@mui/material";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import useDebounce from "@/hooks/useDebounce";

import { TextFieldUI } from "./textFieldUI";
import { IPagination, IReactFormHookProps } from "@/constants/types";
import { ICONS } from "@/constants/icons";

export interface ICustomAutoCompleteOptions {
  value: string;
  label: string;
}

interface IApiResponse<TApi> {
  list: TApi[];
  pagination: IPagination;
}

export interface ICustomAutoCompleteProps<TApi, TOption>
  extends BaseTextFieldProps,
    IReactFormHookProps {
  label?: string;
  textFieldRef?: React.Ref<any>;
  placeholder?: string;
  loading?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  classes?: Partial<AutocompleteClasses>;
  textFieldProps?: BaseTextFieldProps;
  selectOption: TOption[];
  value: TOption | null;
  error?: boolean;
  popupIcon?: ReactNode;
  requierd?: boolean;
  noOptionsText?: string;
  onChange?: (value: TOption | null) => void;
  filterOptions?: (
    options: TOption[],
    state: FilterOptionsState<TOption>
  ) => TOption[];
  onSearch?: (
    name?: string,
    signal?: AbortSignal
  ) => Promise<IApiResponse<TApi> | undefined>;
  onLoadMore?: (
    params: {
      Q?: string;
      PageNumber: number;
      PageSize: number;
    },
    signal?: AbortSignal
  ) => Promise<IApiResponse<TApi> | undefined>;
  pageSize?: number;
  onTextFieldKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
  autoFocus?: boolean;
}

export const AutocompleteCustom = <
  TApi,
  TOption extends { value: string; label: string }
>(
  props: ICustomAutoCompleteProps<TApi, TOption>
) => {
  const {
    textFieldRef,
    label,
    placeholder,
    loading,
    selectOption,
    value,
    fullWidth,
    className,
    classes,
    textFieldProps,
    disabled,
    error,
    validation,
    name,
    popupIcon,
    requierd,
    noOptionsText = "انتخابی وجود ندارد",
    register,
    onChange,
    filterOptions,
    onLoadMore,
    onSearch,
    pageSize = 10,
    onTextFieldKeyDown,
    autoFocus,
  } = props;

  const [inputValue, setInputValue] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState<number | null>(null);

  const { onSubmit: fetchPage, isPending: isFetchingMore } = useAbortableCall<
    { Q?: string; PageNumber: number; PageSize: number },
    IApiResponse<TApi> | undefined
  >(
    async (params, { signal }) => {
      return onLoadMore?.(params, signal);
    },
    (res) => {
      if (res) {
        setTotalPages(res.pagination.totalPages);
      }
    },
    (err) => console.error("Load more error:", err)
  );

  const { onSubmit: fetchValue, isPending: isFetchingValue } = useAbortableCall<
    { Q?: string },
    IApiResponse<TApi> | undefined
  >(
    async ({ Q }, { signal }) => {
      return onSearch?.(Q, signal);
    },
    (res) => {
      if (res) {
        setTotalPages(res.pagination.totalPages);
      }
    },
    (err) => console.error("Load more error:", err)
  );

  const debouncedValue = useDebounce(inputValue, 700);

  useEffect(() => {
    setPageNumber(1);
    fetchValue({
      Q: debouncedValue || undefined,
    });
  }, [debouncedValue]);

  useEffect(() => {
    fetchPage({
      PageNumber: 1,
      PageSize: pageSize,
    });
  }, []);

  const filter = (
    options: TOption[],
    state: FilterOptionsState<TOption>
  ): TOption[] => {
    return options.filter((x) =>
      x.label?.toLowerCase().includes(state.inputValue?.toLowerCase())
    );
  };

  return (
    <Autocomplete
      disabled={disabled}
      className={className}
      classes={classes}
      loading={loading || isFetchingValue}
      loadingText={<ICONS.Loader className="w-8 h-8 animate-spin mx-auto" />}
      fullWidth={fullWidth}
      popupIcon={popupIcon}
      size="small"
      value={value}
      filterOptions={filterOptions || filter}
      onChange={(_, newValue: TOption | null) => {
        onChange?.(newValue);
      }}
      inputValue={inputValue}
      onInputChange={(event, newInputValue, reason) => {
        setInputValue(newInputValue);
      }}
      options={selectOption}
      getOptionLabel={(option) => option?.label ?? ""}
      isOptionEqualToValue={(option, val) => option.value === val.value}
      noOptionsText={noOptionsText}
      slotProps={{
        listbox: {
          style: {
            maxHeight: 300,
            overflow: "auto",
          },
          onScroll: (event) => {
            const listboxNode = event.currentTarget;

            if (isFetchingMore) return;
            if (totalPages !== null && pageNumber >= totalPages) return;

            if (
              listboxNode.scrollTop + listboxNode.clientHeight >=
              listboxNode.scrollHeight - 10
            ) {
              const nextPage = pageNumber + 1;
              setPageNumber(nextPage);
              fetchPage({
                Q: inputValue || undefined,
                PageNumber: nextPage,
                PageSize: pageSize,
              });
            }
          },
        },
      }}
      renderOption={(props, option, { index }) => {
        const isLastOption = index === selectOption.length - 1;

        return (
          <Fragment key={index}>
            <li {...props} key={index}>
              {option.label}
            </li>
            {isLastOption && isFetchingMore && (
              <li
                style={{
                  display: "flex",
                  justifyContent: "center",
                  padding: "8px 0",
                }}
              >
                <ICONS.Loader className="size-7 text-gray-500 animate-spin" />
              </li>
            )}
          </Fragment>
        );
      }}
      renderInput={(params) => (
        <TextFieldUI
          {...params}
          {...textFieldProps}
          name={name}
          label={label}
          error={error}
          required={requierd}
          register={register}
          validation={validation}
          inputRef={textFieldRef}
          onKeyDown={onTextFieldKeyDown}
          placeholder={placeholder}
          autoFocus={autoFocus}
        />
      )}
    />
  );
};
