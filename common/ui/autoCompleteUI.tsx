"use client";

import {
  Fragment,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Autocomplete,
  AutocompleteClasses,
  BaseTextFieldProps,
  FilterOptionsState,
} from "@mui/material";

import { TextFieldUI } from "./textFieldUI";

import { IPagination, IReactFormHookProps } from "@/constants/types";
import { ICONS } from "@/constants/icons";
import { debounce } from "@/lib/debounce";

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
  textFieldRef?: React.Ref<any> | undefined;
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
  filterOptions?:
    | ((options: TOption[], state: FilterOptionsState<TOption>) => TOption[])
    | undefined;
  onSearch?: (name?: string) => Promise<void>;
  onLoadMore?: (params: {
    Q?: string;
    PageNumber: number;
    PageSize: number;
  }) => Promise<IApiResponse<TApi> | undefined>; // <— for fetching next batch
  pageSize?: number;
  onTextFieldKeyDown?: React.KeyboardEventHandler<HTMLDivElement> | undefined;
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
    onSearch,
    onLoadMore,
    pageSize = 50,
    onTextFieldKeyDown,
    autoFocus,
  } = props;

  const [inputValue, setInputValue] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const listboxNodeRef = useRef<HTMLUListElement | null>(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const debouncedSearch = useCallback(
    debounce((query?: string) => {
      if (onSearch) onSearch(query);
    }, 700),
    [onSearch]
  );

  // Initial load when query changes
  useEffect(() => {
    if (!onLoadMore) return;
    const fetchFirstPage = async () => {
      setPageNumber(1);
      const res = await onLoadMore({
        Q: inputValue || undefined,
        PageNumber: 1,
        PageSize: pageSize,
      });
      if (!res) return;

      setTotalPages(res.pagination.totalPages);
    };
    fetchFirstPage();
  }, [inputValue, onLoadMore, pageSize]);

  useEffect(() => {
    const listboxNode = listboxNodeRef.current;
    if (!listboxNode || !onLoadMore) return;

    const handleScroll = async () => {
      if (isFetchingMore) return;
      if (totalPages !== null && pageNumber >= totalPages) return;

      if (
        listboxNode.scrollTop + listboxNode.clientHeight >=
        listboxNode.scrollHeight - 10
      ) {
        setIsFetchingMore(true);
        const nextPage = pageNumber + 1;
        setPageNumber(nextPage);
        const res = await onLoadMore({
          Q: inputValue || undefined,
          PageNumber: nextPage,
          PageSize: pageSize,
        });

        if (!res) return;
        setTotalPages(res.pagination.totalPages);

        setIsFetchingMore(false);
      }
    };

    listboxNode.addEventListener("scroll", handleScroll);
    return () => listboxNode.removeEventListener("scroll", handleScroll);
  }, [
    pageNumber,
    totalPages,
    inputValue,
    onLoadMore,
    pageSize,
    isFetchingMore,
  ]);

  const filter = (options: TOption[], state: FilterOptionsState<TOption>) => {
    return options.filter((x) =>
      x.label?.toLowerCase().includes(state.inputValue?.toLowerCase())
    );
  };

  return (
    <Autocomplete
      disabled={disabled}
      className={className}
      sx={{
        direction: "",
      }}
      classes={classes}
      loading={loading}
      loadingText={<ICONS.Loader className="w-8 h-8 animate-spin mx-auto" />}
      fullWidth={fullWidth}
      popupIcon={popupIcon}
      size="small"
      value={value}
      filterOptions={filterOptions || filter}
      onChange={(_, newValue: TOption | null) => {
        if (!onChange) return;

        onChange(newValue);
      }}
      inputValue={inputValue}
      onInputChange={(event, newInputValue, reason) => {
        setInputValue(newInputValue);

        if (["input", "clear"].includes(reason)) debouncedSearch(newInputValue);
      }}
      options={
        isFetchingMore
          ? [
              ...selectOption,
              { value: "__loader__", label: "درحال دریافت..." } as TOption,
            ]
          : selectOption
      }
      getOptionLabel={(option) => (option ? option.label : "")}
      isOptionEqualToValue={(option, value) => option.label === value.label}
      noOptionsText={noOptionsText}
      renderOption={(props, option, { index }) => {
        const isLastOption = index === selectOption.length - 1;
        return (
          <Fragment key={index}>
            <li {...props} key={props.key}>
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
                <ICONS.Loader size={20} />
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
