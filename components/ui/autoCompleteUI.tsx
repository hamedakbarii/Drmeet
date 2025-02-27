"use client";

import { ReactNode, useState } from "react";
import {
  Autocomplete,
  AutocompleteClasses,
  BaseTextFieldProps,
  FilterOptionsState,
} from "@mui/material";
import { IReactFormHookProps } from "@/constants/types";
import { ICONS } from "@/constants/icons";
import { TextFieldUI } from "./textFieldUI";

export interface ICustomAutoCompleteOptions {
  value: string;
  label: string;
}
export interface ICustomAutoCompleteProps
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
  selectOption: ICustomAutoCompleteOptions[];
  value: ICustomAutoCompleteOptions | null;
  error?: boolean;
  popupIcon?: ReactNode;
  requierd?: boolean;
  noOptionsText?: string;
  onChange?: (value: ICustomAutoCompleteOptions | null) => void;
  filterOptions?:
    | ((
        options: ICustomAutoCompleteOptions[],
        state: FilterOptionsState<ICustomAutoCompleteOptions>
      ) => ICustomAutoCompleteOptions[])
    | undefined;
  onSearch?: (name: string) => Promise<void>;
  onTextFieldKeyDown?: React.KeyboardEventHandler<HTMLDivElement> | undefined;
  autoFocus?: boolean;
}

const AutocompleteCustom = (props: ICustomAutoCompleteProps) => {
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
    onTextFieldKeyDown,
    autoFocus,
  } = props;

  const [inputValue, setInputValue] = useState("");

  const filter = (
    options: ICustomAutoCompleteOptions[],
    state: FilterOptionsState<ICustomAutoCompleteOptions>
  ) => {
    return options.filter((x) =>
      x.label?.toLowerCase().includes(state.inputValue?.toLowerCase())
    );
  };

  const handleClear = () => {
    setInputValue("");
    if (!onChange) return;

    onChange(null);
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
      // filterOptions={filterOptions || filter}
      onChange={(_, newValue: ICustomAutoCompleteOptions | null) => {
        if (!onChange) return;

        onChange(newValue);
      }}
      inputValue={inputValue}
      onInputChange={(event, newInputValue) => {
        setInputValue(newInputValue);
        if (!onSearch) return;
        onSearch(newInputValue);
      }}
      options={selectOption || []}
      getOptionLabel={(option) => (option ? option.label : "")}
      isOptionEqualToValue={(option, value) => option.label === value.label}
      noOptionsText={noOptionsText}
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

export default AutocompleteCustom;
