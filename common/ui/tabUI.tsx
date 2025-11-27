import { Tabs, Tab, TabsProps } from "@mui/material";
import React, { ReactNode } from "react";

// TODO: Extend the TabProps(single Tab)
export interface ITabChildren<L extends string | ReactNode, V> {
  label: L;
  value: V;
  disabled?: boolean;
  className?: string;
}

interface TabUIProps<L extends ReactNode, V>
  extends Omit<TabsProps, "children"> {
  tabs: ITabChildren<L, V>[];
}

export const TabUI = <L extends ReactNode, V>({
  tabs,
  ...props
}: TabUIProps<L, V>) => {
  return (
    <Tabs
      {...props}
      sx={{
        "& .MuiTabs-indicator": {
          display: "flex",
          justifyContent: "center",
          backgroundColor: "transparent",
        },
        "& .MuiTabs-indicatorSpan": {
          maxWidth: 40,
          width: "100%",
          backgroundColor: "#635ee7",
        },
      }}
      TabIndicatorProps={{
        children: <span className="MuiTabs-indicatorSpan" />,
      }}
      textColor="secondary"
    >
      {tabs.map((tab) => (
        <Tab
          key={`${tab.value}`}
          disabled={tab.disabled}
          label={tab.label}
          value={tab.value}
          className={tab.className}
        />
      ))}
    </Tabs>
  );
};
