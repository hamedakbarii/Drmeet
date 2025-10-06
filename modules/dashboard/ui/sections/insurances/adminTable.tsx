"use client";

import { useCallback, useEffect, useMemo } from "react";
import Image from "next/image";
import { Checkbox } from "@mui/material";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useInsurancesCtx } from "../../context/insurances";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetInsurancesResponse } from "@/modules/dashboard/services/models/IGetInsurancesResponse";
import { ICONS } from "@/constants/icons";

interface AdminTableProps {
  haveSelect?: boolean;
}

export const AdminTable = ({ haveSelect }: AdminTableProps) => {
  const {
    states: {
      isLoading,
      insurancesList,
      selectedBaseInsurances,
      selectedSupplementInsurances,
      pageNumber,
      isBaseInsurance,
    },
    actions: {
      setPageNumber,
      setSelectedInsurance,
      setSelectedBaseInsurances,
      setSelectedSupplementInsurances,
    },
    handlers: { getInsurancesListByAdmin },
  } = useInsurancesCtx();

  console.log({
    isBaseInsurance,
    type: typeof isBaseInsurance,
    boolean: !!isBaseInsurance,
    selectedSupplementInsurances,
  });

  const handleSelect = (id: string, checked: boolean) => {
    if (!haveSelect) return;

    if (checked) {
      if (!!isBaseInsurance) {
        const newList = [...selectedBaseInsurances, id];

        return setSelectedBaseInsurances(newList);
      } else {
        const newList = [...selectedSupplementInsurances, id];

        return setSelectedSupplementInsurances(newList);
      }
    }

    if (!!isBaseInsurance) {
      const newList = selectedBaseInsurances.filter((s) => s !== id);

      return setSelectedBaseInsurances(newList);
    } else {
      const newList = selectedSupplementInsurances.filter((s) => s !== id);

      return setSelectedSupplementInsurances(newList);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (!insurancesList || !haveSelect) return;

    const currentListIds = insurancesList.list.map((item) => item.id);

    if (checked) {
      if (!!isBaseInsurance) {
        const newList = [
          ...new Set([...selectedBaseInsurances, ...currentListIds]),
        ];
        return setSelectedBaseInsurances(newList);
      } else {
        const newList = [
          ...new Set([...selectedSupplementInsurances, ...currentListIds]),
        ];
        return setSelectedSupplementInsurances(newList);
      }
    }

    if (!!isBaseInsurance) {
      const newList = selectedBaseInsurances.filter(
        (s) => !currentListIds.includes(s)
      );

      return setSelectedBaseInsurances(newList);
    } else {
      const newList = selectedSupplementInsurances.filter(
        (s) => !currentListIds.includes(s)
      );

      return setSelectedSupplementInsurances(newList);
    }
  };

  const handlePageChange = (pageNumber: number, pageSize: number) => {
    setPageNumber(pageNumber);
  };

  useEffect(() => {
    getInsurancesListByAdmin({});
  }, [pageNumber]);

  const selectedAll = useMemo(() => {
    if (!haveSelect || !insurancesList) return false;

    if (!!isBaseInsurance) {
      if (selectedBaseInsurances.length === 0) return false;

      return insurancesList.list.every((s) =>
        selectedBaseInsurances.includes(s.id)
      );
    } else {
      if (selectedSupplementInsurances.length === 0) return false;

      return insurancesList.list.every((s) =>
        selectedSupplementInsurances.includes(s.id)
      );
    }
  }, [insurancesList, selectedBaseInsurances]);

  const isSelected = useCallback(
    (id: string) => {
      if (!haveSelect) return false;

      if (!!isBaseInsurance)
        return selectedBaseInsurances.some((s) => s === id);

      return selectedSupplementInsurances.some((s) => s === id);
    },
    [selectedBaseInsurances, selectedSupplementInsurances]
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
            const isChecked = !selectedBaseInsurances.includes(v);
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
