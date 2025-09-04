"use client";

import _ from "lodash";
import { ReactNode, useState } from "react";
import {
  Autocomplete,
  AutocompleteClasses,
  BaseTextFieldProps,
  Checkbox,
  FilterOptionsState,
} from "@mui/material";

import { TextFieldUI } from "./textFieldUI";

import { IReactFormHookProps } from "@/constants/types";
import { ICONS } from "@/constants/icons";

export interface ICustomAutoCompleteMultipleOptions {
  value: string;
  label: string;
  tag?: any;
}
export interface ICustomAutoCompleteMultipleProps
  extends BaseTextFieldProps,
    IReactFormHookProps {
  label?: string;
  textFieldRef?: React.Ref<any> | undefined;
  loading?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  classes?: Partial<AutocompleteClasses>;
  textFieldProps?: BaseTextFieldProps;
  selectOption: ICustomAutoCompleteMultipleOptions[];
  value?: ICustomAutoCompleteMultipleOptions[];
  error?: boolean;
  popupIcon?: ReactNode;
  requierd?: boolean;
  noOptionsText?: string;
  limitTags?: number;
  disableCloseOnSelect?: boolean;
  onChange: (value: ICustomAutoCompleteMultipleOptions[]) => void;
  filterOptions?:
    | ((
        options: ICustomAutoCompleteMultipleOptions[],
        state: FilterOptionsState<ICustomAutoCompleteMultipleOptions>
      ) => ICustomAutoCompleteMultipleOptions[])
    | undefined;
  onSearch?: (name: string) => Promise<void>;
  onTextFieldKeyDown?: React.KeyboardEventHandler<HTMLDivElement> | undefined;
}

const AutocompleteMultipleUiKit = (props: ICustomAutoCompleteMultipleProps) => {
  const {
    textFieldRef,
    label,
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
    limitTags = 1,
    disableCloseOnSelect = true,
  } = props;

  const [inputValue, setInputValue] = useState("");
  const [timerID, setTimerID] = useState<NodeJS.Timeout | null>(null);

  const filter = (
    options: ICustomAutoCompleteMultipleOptions[],
    state: FilterOptionsState<ICustomAutoCompleteMultipleOptions>
  ) => {
    const uniqList = _(options)
      .uniqBy((x) => x.label)
      .value();

    return uniqList.filter((x) =>
      x.label.toLowerCase().includes(state.inputValue.toLowerCase())
    );
  };

  const icon = <ICONS.Square className="size-5 ml-3" />;
  const checkedIcon = <ICONS.SquareCheck className="size-5 ml-3" />;

  return (
    <Autocomplete
      multiple
      disableCloseOnSelect={disableCloseOnSelect}
      limitTags={limitTags}
      disabled={disabled}
      className={className}
      classes={classes}
      loading={loading}
      fullWidth={fullWidth}
      popupIcon={popupIcon}
      size="small"
      value={value}
      filterOptions={filterOptions || filter}
      onChange={(event, newValue) => {
        onChange(newValue);
      }}
      inputValue={inputValue}
      onInputChange={(event, newInputValue, reason) => {
        setInputValue(newInputValue);
        if (reason === "input" && onSearch) {
          timerID && clearTimeout(timerID);
          const tId = setTimeout(() => onSearch(newInputValue), 1000);
          setTimerID(tId);
        }
        if (reason === "clear" && onSearch) {
          onSearch("");
        }
      }}
      options={selectOption || []}
      key={"AutoCompleteMultiple"}
      isOptionEqualToValue={(option, value) => option.value === value.value}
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
        />
      )}
      renderOption={(props, option, { selected }) => {
        const { ...optionProps } = props;

        return (
          <li {...optionProps} key={option.value}>
            <Checkbox
              key={option.value}
              icon={icon}
              checkedIcon={checkedIcon}
              style={{ marginRight: 8 }}
              checked={selected}
              className="!m-0 !p-0"
            />
            {option.label}
          </li>
        );
      }}
    />
  );
};

export { AutocompleteMultipleUiKit };
