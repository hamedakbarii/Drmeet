"use client";

import {
  Fragment,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { throttle } from "lodash";
import {
  Autocomplete,
  AutocompleteClasses,
  BaseTextFieldProps,
  FilterOptionsState,
} from "@mui/material";
import Image from "next/image";

import { cn } from "@/lib/cn";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import useDebounce from "@/hooks/useDebounce";

import { TextFieldUI } from "./textFieldUI";

import { IPagination, IReactFormHookProps } from "@/constants/types";
import { ICONS } from "@/constants/icons";

export interface ICustomAutoCompleteOptions<
  L extends string,
  V extends number | string | boolean,
  E extends number | string = never,
  P extends string | null = never,
> {
  label: L;
  value: V;
  extraData?: E;
  picture?: P;
}

interface IApiResponse<TApi> {
  list: TApi[];
  pagination: IPagination;
}

type ILoadMoreParams = {
  searchedValue?: string;
  PageNumber?: number;
  PageSize?: number;
};

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export interface ICustomAutoCompleteProps<TApi, TOption>
  extends BaseTextFieldProps, IReactFormHookProps {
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
    state: FilterOptionsState<TOption>,
  ) => TOption[];
  onLoadMore?: (
    params: ILoadMoreParams,
    signal?: AbortSignal,
  ) => Promise<IApiResponse<TApi> | undefined>;
  pageSize?: number;
  onTextFieldKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
  autoFocus?: boolean;
}

export const AutocompleteCustom = <
  TApi,
  TOption extends ICustomAutoCompleteOptions<
    string,
    string | number | boolean,
    string | number,
    string | null
  >,
>(
  props: ICustomAutoCompleteProps<TApi, TOption>,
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
    pageSize = 10,
    autoFocus,
    register,
    onChange,
    filterOptions,
    onLoadMore,
    onTextFieldKeyDown,
  } = props;
  const lastScrollTop = useRef(0);

  const [inputValue, setInputValue] = useState(value ? value.label : "");
  const [searchQuery, setSearchQuery] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState<number | null>(null);

  const { onSubmit: fetchPage, isPending: isFetchingMore } = useAbortableCall<
    ILoadMoreParams,
    IApiResponse<TApi> | undefined
  >(
    async (params, { signal }) => {
      return onLoadMore?.(params, signal);
    },
    (res) => {
      if (res && res.pagination) {
        setTotalPages(res.pagination.totalPages);
      }
    },
    (err) => console.error("Load more error:", err),
  );

  const handleScroll = useCallback(
    throttle((listboxNode: HTMLUListElement | null) => {
      if (!listboxNode) return;

      const { scrollTop, clientHeight, scrollHeight } = listboxNode;

      const isScrollingDown = scrollTop > lastScrollTop.current;
      lastScrollTop.current = scrollTop;

      if (!isScrollingDown) return;

      if (isFetchingMore || (totalPages !== null && pageNumber >= totalPages)) {
        return;
      }

      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 50;

      if (isNearBottom) {
        const nextPage = pageNumber + 1;
        setPageNumber(nextPage);
        fetchPage({
          searchedValue: inputValue || undefined,
          PageNumber: nextPage,
          PageSize: pageSize,
        });
      }
    }, 300),
    [isFetchingMore, totalPages, pageNumber, inputValue, fetchPage, pageSize],
  );

  const filter = (
    options: TOption[],
    state: FilterOptionsState<TOption>,
  ): TOption[] => {
    return options.filter((x) =>
      x.label?.toLowerCase().includes(state.inputValue?.toLowerCase()),
    );
  };

  const debouncedValue = useDebounce(searchQuery, 700);

  useEffect(() => {
    setPageNumber(1);
    fetchPage({
      searchedValue: debouncedValue || undefined,
      PageNumber: 1,
      PageSize: pageSize,
    });
  }, [debouncedValue]);

  useEffect(() => {
    fetchPage({
      PageNumber: 1,
      PageSize: pageSize,
    });
  }, []);

  useEffect(() => {
    setInputValue(value?.label ?? "");
  }, [value]);

  useEffect(() => {
    return () => {
      handleScroll.cancel?.();
    };
  }, [handleScroll]);

  const isLoading = pageNumber === 1 ? isFetchingMore : loading;
  const memoizedOptions = useMemo(() => selectOption, [selectOption.length]);

  return (
    <Autocomplete
      disabled={disabled}
      className={className}
      classes={classes}
      loading={isLoading}
      loadingText={<ICONS.Loader className="w-8 h-8 animate-spin mx-auto" />}
      fullWidth={fullWidth}
      popupIcon={popupIcon}
      size="small"
      value={value}
      filterOptions={filterOptions || filter}
      onChange={(_, newValue: TOption | null) => {
        onChange?.(newValue);
        setInputValue(newValue?.label ?? "");
      }}
      inputValue={inputValue}
      onInputChange={(event, newInputValue, reason) => {
        if (reason === "input") {
          setInputValue(newInputValue);
          setSearchQuery(newInputValue);
        }
        if (reason === "clear") {
          setInputValue("");
          setSearchQuery("");
          setPageNumber(1);

          fetchPage({
            PageNumber: 1,
            PageSize: pageSize,
          });
        }
      }}
      options={memoizedOptions}
      getOptionLabel={(option) => option?.label ?? ""}
      isOptionEqualToValue={(option, val) => option.value === val.value}
      noOptionsText={noOptionsText}
      slotProps={{
        listbox: {
          style: {
            maxHeight: 300,
            overflow: "auto",
          },
          onScroll: (event: React.UIEvent<HTMLUListElement>) => {
            handleScroll(event.currentTarget);
          },
        },
      }}
      renderOption={(props, option, { index }) => {
        const { key, ...rest } = props;

        const isLastOption = index === selectOption.length - 1;

        return (
          <Fragment key={`frag-${option.value}-${index}`}>
            <li
              key={key}
              {...rest}
              className={cn(
                "",
                props.className,
                option.picture && "flex items-center gap-3",
              )}
            >
              {option.picture && (
                <div className="relative size-10 rounded-full">
                  <Image
                    fill
                    src={BASE_URL + option.picture}
                    alt={option.label}
                    unoptimized
                  />
                </div>
              )}
              {option.label}
            </li>

            {isLastOption && isFetchingMore && (
              <li key={`loader-${index}`} className="flex justify-center py-2">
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
