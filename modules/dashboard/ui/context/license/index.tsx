"use client";

import { createContext, useContext, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getLicenseById, getLicenses } from "@/modules/dashboard/services";

import { ICtxValue } from "./models";
import { IGetLicensesResponse } from "@/modules/dashboard/services/models/IGetLicensesResponse";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { Status } from "@/constants/enums";
import { IGetLicenseByIdResponse } from "@/modules/dashboard/services/models/IGetLicenseByIdResponse";

const LicenseCtx = createContext<ICtxValue | null>(null);

const statusOptions = [
  {
    label: "فعال",
    value: Status.Active,
  },
  {
    label: "غیرفعال",
    value: Status.DeActive,
  },
];

const LicenseProvider = ({ children }: { children: React.ReactNode }) => {
  const [licensesList, setLicensesList] = useState<IGetLicensesResponse | null>(
    null
  );
  const [license, setLicense] = useState<IGetLicenseByIdResponse | null>(null);
  const [selectedLicense, setSelectedLicense] = useState<
    IGetLicensesResponse["list"][number] | null
  >(null);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<
    ICustomAutoCompleteOptions<string, Status>
  >(statusOptions[0]);
  const [pageNumber, setPageNumber] = useState(1);

  const { isPending: isLicenseListLoading, onSubmit: getLicensesList } =
    useAbortableCall<IGetLicensesResponse | null>(
      async ({ signal }) => {
        setSelectedLicense(null);
        const data = await getLicenses(
          {
            Title: !!title ? title : undefined,
            Status: Boolean(status.value),
            PageNumber: pageNumber,
            PageSize: 10,
          },
          { signal }
        );

        return data;
      },
      (data) => {
        if (!data) return;

        setLicensesList(data);
      }
    );

  const { isPending: isLicenseByIdLoading, onSubmit: getLicenseItemById } =
    useAbortableCall(
      async (id: number, { signal }) => {
        setSelectedLicense(null);
        const data = await getLicenseById(id, { signal });

        return data;
      },
      (data) => {
        if (!data) return;

        setLicense(data);
      }
    );

  const value: ICtxValue = {
    states: {
      isLoading: isLicenseListLoading || isLicenseByIdLoading,
      licensesList,
      license,
      selectedLicense,
      title,
      status,
      pageNumber,
    },
    actions: {
      setTitle,
      setPageNumber,
      setSelectedLicense,
      setStatus,
      setLicense
    },
    handlers: {
      getLicensesList,
      getLicenseItemById,
    },
  };
  return <LicenseCtx value={value}>{children}</LicenseCtx>;
};

const useLicenseCtx = () => {
  const ctx = useContext(LicenseCtx);
  if (!ctx)
    throw new Error("useLicenseCtx must be used within a LicenseProvider");

  return ctx;
};

export { LicenseProvider, useLicenseCtx, statusOptions };
