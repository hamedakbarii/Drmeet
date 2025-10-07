"use client";

import { useCallback, useEffect, useMemo } from "react";
import Image from "next/image";
import { Checkbox } from "@mui/material";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useAdminInsurancesCtx } from "../../../context/insurances/adminInsurancesCtx";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetInsurancesResponse } from "@/modules/dashboard/services/models/IGetInsurancesResponse";
import { ICONS } from "@/constants/icons";

interface BaseAdminTableProps {
  haveSelect?: false;
}

interface SelectableAdminTableProps {
  haveSelect: true;
  selectedBaseInsurances: string[];
  selectedSupplementInsurances: string[];
  onSelectBasicInsuranceChange: (ids: string[]) => void;
  onSelectSupplementInsuranceChange: (ids: string[]) => void;
}

type AdminTableProps = BaseAdminTableProps | SelectableAdminTableProps;

export const AdminTable = (props: AdminTableProps) => {
  const {
    states: { isLoading, insurancesList, pageNumber, isBaseInsurance },
    actions: { setPageNumber, setSelectedInsurance },
    handlers: { getInsurancesList },
  } = useAdminInsurancesCtx();

  const haveSelect = props.haveSelect === true;

  const handleSelect = (id: string, checked: boolean) => {
    if (!haveSelect) return;

    if (checked) {
      if (!!isBaseInsurance) {
        const newList = [...props.selectedBaseInsurances, id];

        return props.onSelectBasicInsuranceChange(newList);
      } else {
        const newList = [...props.selectedSupplementInsurances, id];

        return props.onSelectSupplementInsuranceChange(newList);
      }
    }

    if (!!isBaseInsurance) {
      const newList = props.selectedBaseInsurances.filter((s) => s !== id);

      return props.onSelectBasicInsuranceChange(newList);
    } else {
      const newList = props.selectedSupplementInsurances.filter(
        (s) => s !== id
      );

      return props.onSelectSupplementInsuranceChange(newList);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (!insurancesList || !haveSelect) return;

    const currentListIds = insurancesList.list.map((item) => item.id);

    if (checked) {
      if (!!isBaseInsurance) {
        const newList = [
          ...new Set([...props.selectedBaseInsurances, ...currentListIds]),
        ];
        return props.onSelectBasicInsuranceChange(newList);
      } else {
        const newList = [
          ...new Set([
            ...props.selectedSupplementInsurances,
            ...currentListIds,
          ]),
        ];
        return props.onSelectSupplementInsuranceChange(newList);
      }
    }

    if (!!isBaseInsurance) {
      const newList = props.selectedBaseInsurances.filter(
        (s) => !currentListIds.includes(s)
      );

      return props.onSelectBasicInsuranceChange(newList);
    } else {
      const newList = props.selectedSupplementInsurances.filter(
        (s) => !currentListIds.includes(s)
      );

      return props.onSelectSupplementInsuranceChange(newList);
    }
  };

  const handlePageChange = (pageNumber: number, pageSize: number) => {
    setPageNumber(pageNumber);
  };

  useEffect(() => {
    getInsurancesList({});
  }, [pageNumber]);

  const selectedAll = useMemo(() => {
    if (!haveSelect || !insurancesList) return false;

    if (!!isBaseInsurance) {
      if (props.selectedBaseInsurances.length === 0) return false;

      return insurancesList.list.every((s) =>
        props.selectedBaseInsurances.includes(s.id)
      );
    } else {
      if (props.selectedSupplementInsurances.length === 0) return false;

      return insurancesList.list.every((s) =>
        props.selectedSupplementInsurances.includes(s.id)
      );
    }
  }, [insurancesList, props]);

  const isSelected = useCallback(
    (id: string) => {
      if (!haveSelect) return false;

      if (!!isBaseInsurance)
        return props.selectedBaseInsurances.some((s) => s === id);

      return props.selectedSupplementInsurances.some((s) => s === id);
    },
    [props]
  );

  const columns: IColumn<IGetInsurancesResponse["list"][number]>[] = [
    {
      key: "picture",
      dataIndex: "picture",
      title: "تصویر",
      render: (v: string | null, row) => (
        <div className="flex justify-center">
          {v ? (
            <div className="relative size-10 rounded-full overflow-hidden">
              <Image fill src={"data:image/png;base64," + v} alt={row.name} />
            </div>
          ) : (
            <ICONS.NoImage className="text-gray-500" />
          )}
        </div>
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
    {
      key: "isBaseInsurance",
      dataIndex: "isBaseInsurance",
      title: "نوع بیمه",
      render: (v: boolean) => (
        <div className="flex justify-center">
          <BadgeUI
            label={v ? "پایه" : "تکمیلی"}
            varriant={v ? "success" : "secondary"}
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
          onClick={() => handleSelectAll(!selectedAll)}
        />
      ),
      render: (v) => (
        <Checkbox
          size="small"
          color="secondary"
          checked={isSelected(v)}
          onClick={() => {
            const isChecked = !props.selectedBaseInsurances.includes(v);
            handleSelect(v, isChecked);
          }}
        />
      ),
    });

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={insurancesList?.list || []}
      pageNumber={insurancesList?.pagination.pageNumber}
      totalPages={insurancesList?.pagination.totalPages}
      totalCount={insurancesList?.pagination.totalCount}
      pageSize={insurancesList?.pagination.pageSize}
      onPaginationLoad={handlePageChange}
      onClick={(r) => setSelectedInsurance(r)}
    />
  );
};
