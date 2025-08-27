"use client";

import { useEffect, useMemo } from "react";
import { Checkbox } from "@mui/material";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useCenterServicesCtx } from "../../context/centerServices";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetAvailableServicesResponse";

export const Table = () => {
  const {
    states: { isLoading, availableServicesList, selectedServices },
    actions: {
      setPageNumber,
      setSelectedAvailableService,
      setSelectedServices,
    },
    handlers: { getServices },
  } = useCenterServicesCtx();

  const handleChange = (id: string, checked: boolean) => {
    if (!checked) {
      const filteredServices = selectedServices.filter((s) => s !== id);

      return setSelectedServices(filteredServices);
    }

    const newServicesList = [...selectedServices, id];
    return setSelectedServices(newServicesList);
  };

  useEffect(() => {
    getServices();
  }, []);

  const selectedAll = useMemo(() => {
    if (!availableServicesList || selectedServices.length === 0) return false;

    const availabelServicesIds = availableServicesList.list.map((s) => s.id);

    return availabelServicesIds.every((id) => selectedServices.includes(id));
  }, [selectedServices, availableServicesList]);

  const columns: IColumn<IGetAvailableServicesResponse["list"][number]>[] = [
    {
      key: "id",
      dataIndex: "id",
      title: (
        <Checkbox
          size="small"
          color="secondary"
          checked={selectedAll}
          onChange={(e, c) =>
            setSelectedServices(
              c ? [...(availableServicesList?.list.map((s) => s.id) || [])] : []
            )
          }
        />
      ),
      width: 40,
      render: (v: string) => (
        <Checkbox
          size="small"
          color="secondary"
          checked={selectedServices.some((id) => id === v)}
          onChange={(e, c) => handleChange(v, c)}
        />
      ),
    },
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
