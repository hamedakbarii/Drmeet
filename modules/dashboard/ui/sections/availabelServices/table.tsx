"use client";

import { useEffect, useMemo } from "react";
import { Checkbox } from "@mui/material";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useAvailableServicesCtx } from "../../context/availableServices";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetAvailableServicesResponse";
import { User } from "@/constants/enums/user";

interface TableProps {
  haveSelect?: boolean;
}

export const Table = ({ haveSelect }: TableProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, availableServicesList, selectedServices, pageNumber },
    actions: {
      setPageNumber,
      setSelectedAvailableService,
      setSelectedServices,
    },
    handlers: { getServices },
  } = useAvailableServicesCtx();

  const handleSelect = (id: string, checked: boolean) => {
    if (!haveSelect) return;

    if (checked) {
      const newList = [...selectedServices, id];

      return setSelectedServices(newList);
    }

    const newList = selectedServices.filter((s) => s !== id);

    return setSelectedServices(newList);
  };

  const handleSelectAll = (checked: boolean) => {
    if (!availableServicesList || !haveSelect) return;

    const currentListIds = availableServicesList.list.map((item) => item.id);

    if (checked) {
      const newList = [...new Set([...selectedServices, ...currentListIds])];

      return setSelectedServices(newList);
    }

    const newList = selectedServices.filter((s) => !currentListIds.includes(s));

    return setSelectedServices(newList);
  };

  useEffect(() => {
    getServices();
  }, [pageNumber]);

  useEffect(() => {
    if (!userInfo || userInfo.userType !== User.Center || !haveSelect) return;

    const { user } = userInfo;
    const centerServices = user.servicesAvailable?.map((s) => s.id) || [];

    setSelectedServices(centerServices);
  }, []);

  const selectedAll = useMemo(() => {
    if (!haveSelect || selectedServices.length === 0 || !availableServicesList)
      return false;

    return availableServicesList.list.every((s) =>
      selectedServices.includes(s.id)
    );
  }, [availableServicesList, selectedServices]);

  const columns: IColumn<IGetAvailableServicesResponse["list"][number]>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      render: (v: boolean) => (
        <div className="flex justify-center">
          <BadgeUI
            label={v ? "فعال" : "غیرفعال"}
            varriant={v ? "success" : "error"}
          />
        </div>
      ),
    },
  ];

  if (haveSelect)
    columns.splice(0, 0, {
      key: "id",
      dataIndex: "id",
      width: 40,
      title: (
        <Checkbox
          size="small"
          color="secondary"
          checked={selectedAll}
          onChange={(e, c) => handleSelectAll(c)}
        />
      ),
      render: (v) => (
        <Checkbox
          size="small"
          color="secondary"
          checked={selectedServices.some((s) => s === v)}
          onChange={(e, c) => handleSelect(v, c)}
        />
      ),
    });

  useEffect(() => {
    getServices();
  }, [pageNumber]);

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={availableServicesList?.list || []}
      pageNumber={availableServicesList?.pagination.pageNumber}
      totalPages={availableServicesList?.pagination.totalPages}
      totalCount={availableServicesList?.pagination.totalCount}
      pageSize={availableServicesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedAvailableService(r)}
    />
  );
};
