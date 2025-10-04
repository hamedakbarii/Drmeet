"use client";

import { useState } from "react";
import { Autocomplete, TextField } from "@mui/material";
import { TextFieldUI } from "./textFieldUI";

interface TagInputProps {
  label?: string;
  placeholder?: string;
  value: string[];
  required?: boolean;
  limitTags?: number;
  onChange?: (tags: string[]) => void;
}

export function TagInputUI({
  value,
  label = "برچسب",
  placeholder = "علمی...",
  required,
  limitTags = 3,
  onChange,
}: TagInputProps) {
  const [tags, setTags] = useState<string[]>(value);

  const handleChange = (event: React.SyntheticEvent, value: string[]) => {
    setTags(value);

    if (onChange) onChange(value);
  };

  return (
    <Autocomplete
      style={{ margin: "10px 0" }}
      multiple
      size="small"
      options={tags}
      value={tags}
      freeSolo
      autoSelect
      onChange={handleChange}
      limitTags={limitTags}
      renderInput={(params) => (
        <TextFieldUI
          {...params}
          required={required}
          label={label}
          placeholder={placeholder}
          value={tags}
        />
      )}
    />
  );
}
