"use client";

import { useEffect, useMemo } from "react";
import { Checkbox } from "@mui/material";

import { BadgeUI } from "@/common/ui/badgeUI";
import MuiTable from "@/common/ui/table/muiTable";

import { useAvailableServicesCtx } from "../../context/availableServices";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetAvailableServicesResponse";

interface AdminTableProps {
  haveSelect?: boolean;
}

export const AdminTable = ({ haveSelect }: AdminTableProps) => {
  const {
    states: {
      isLoading,
      availableServicesList,
      pageNumber,
      selectedServices,
      selectedAvailableService,
    },
    actions: {
      setPageNumber,
      setSelectedAvailableService,
      setSelectedServices,
    },
    handlers: { getServicesByAdmin },
  } = useAvailableServicesCtx();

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

  const handleSelect = (id: number, checked: boolean) => {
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

  const selectedAll = useMemo(() => {
    if (!haveSelect || selectedServices.length === 0 || !availableServicesList)
      return false;

    return availableServicesList.list.every((s) =>
      selectedServices.includes(s.id)
    );
  }, [availableServicesList, selectedServices]);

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
          onClick={() => handleSelectAll(!selectedAll)}
        />
      ),
      render: (v) => (
        <Checkbox
          size="small"
          color="secondary"
          checked={selectedServices.some((s) => s === v)}
          onClick={() => {
            const isChecked = !selectedServices.includes(v);
            handleSelect(v, isChecked);
          }}
        />
      ),
    });

  useEffect(() => {
    getServicesByAdmin();
  }, [pageNumber]);

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      selectedRow={
        selectedAvailableService as IGetAvailableServicesResponse["list"][number]
      }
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
