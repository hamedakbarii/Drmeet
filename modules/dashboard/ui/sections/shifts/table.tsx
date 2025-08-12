"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { toPersianDigits, toPersianTimes } from "@/lib/dateTimeHelper";
import { deleteDoctorShift } from "@/modules/dashboard/services";

import MuiTable from "@/common/ui/table/muiTable";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { PopoverCol } from "@/common/ui/popoverCol";
import { BadgeUI } from "@/common/ui/badgeUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { AddShift } from "./addShift";
import { EditShift } from "./editShift";
import { useShiftsCtx } from "../../context/shifts";

import { ICustomGetDoctorsShiftsResponse } from "../../context/shifts";
import { ICONS } from "@/constants/icons";
import { IColumn } from "@/common/ui/table/muiTable";
import { WeekDays, WeekDaysLabel } from "@/constants/enums/weekDays";
import {
  ShiftActivityStatus,
  ShiftActivityStatusLabels,
} from "@/constants/enums/shiftActivityStatus";

export const Table = () => {
  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const {
    states: { isLoading, shifts, selectedDay },
    actions: { setSelectedDay },
    handlers: { getShifts },
  } = useShiftsCtx();
  const confirm = useConfirm();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDelete = async (
    selectedDay: ICustomGetDoctorsShiftsResponse | null
  ) => {
    try {
      if (!selectedDay) return;

      await confirm({
        description: `آیا از حذف شیفت «${
          WeekDaysLabel[selectedDay.dayOfWeek]
        }» خود مطمئنید؟`,
      }).then(async () => {
        setIsSubmitting(true);

        const res = await deleteDoctorShift(selectedDay.shiftId);
        if (!res) return;

        const { message } = res;

        toast.success(message);
        getShifts();
        setSelectedDay(null);
      });
    } catch (error) {
      console.log("ERROR_IN_DELETING_DOCTOR_SHIFT", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const columns: IColumn<ICustomGetDoctorsShiftsResponse>[] = [
    {
      key: "dayOfWeek",
      dataIndex: "dayOfWeek",
      title: "روز",
      render: (v: WeekDays) => WeekDaysLabel[v],
    },
    {
      key: "startTime",
      dataIndex: "startTime",
      title: "شروع",
      render: (v: string | null) => (v ? toPersianTimes(v) : "-"),
    },
    {
      key: "endTime",
      dataIndex: "endTime",
      title: "پایان",
      render: (v: string | null) => (v ? toPersianTimes(v) : "-"),
    },
    {
      key: "meetTime",
      dataIndex: "meetTime",
      title: "زمان ویزیت",
      render: (v: string | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "description",
      dataIndex: "description",
      title: "توضیحات",
      render: (v: string | null) => (
        <PopoverCol title={v || "-"} maxLengthValue={30} />
      ),
    },
    {
      key: "activityStatus",
      dataIndex: "activityStatus",
      title: "وضعیت",
      render: (v: ShiftActivityStatus) => {
        const status = ShiftActivityStatusLabels[v];

        return (
          <div className="flex justify-center">
            <BadgeUI label={status.label} varriant={status.color} />
          </div>
        );
      },
    },
    {
      key: "actions",
      dataIndex: "actions",
      title: "عملیات",
      render: (v, r) => {
        const isEdit = r.startTime && r.endTime;
        const isTarget = selectedDay
          ? r.shiftId === selectedDay.shiftId
          : false;

        return (
          <div className="flex justify-center gap-2">
            {isEdit ? (
              <>
                <TooltipUI title="ویرایش" position="top">
                  <ButtonUI
                    disabled={isTarget ? isSubmitting : false}
                    className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();

                      setSelectedDay(r);
                      setActions((prev) => ({
                        ...prev,
                        edit: true,
                      }));
                    }}
                  >
                    <ICONS.Edit className="text-sky-600 size-5" />
                  </ButtonUI>
                </TooltipUI>
                <TooltipUI title="حذف" position="top">
                  <ButtonUI
                    loading={isTarget ? isSubmitting : false}
                    className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();

                      setSelectedDay(r);
                      handleDelete(r);
                    }}
                  >
                    <ICONS.Remove className="text-rose-600 size-5" />
                  </ButtonUI>
                </TooltipUI>
              </>
            ) : (
              <TooltipUI title="افزودن" position="top">
                <button
                  className="!min-w-fit !p-1 !relative !z-10 !bg-transparent !border-none !shadow-none"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    setSelectedDay(r);
                    setActions((prev) => ({
                      ...prev,
                      add: true,
                    }));
                  }}
                >
                  <ICONS.Add className="text-green-600 size-5" />
                </button>
              </TooltipUI>
            )}
          </div>
        );
      },
    },
  ];

  useEffect(() => {
    getShifts();
  }, []);

  return (
    <>
      <MuiTable
        rowKey="shiftId"
        loading={isLoading}
        data={shifts || []}
        columns={columns}
      />

      {actions.add && selectedDay && (
        <AddShift
          onClose={() => {
            setSelectedDay(null);
            setActions((prev) => ({ ...prev, add: false }));
          }}
        />
      )}

      {actions.edit && selectedDay && (
        <EditShift
          onClose={() => {
            setSelectedDay(null);
            setActions((prev) => ({ ...prev, edit: false }));
          }}
        />
      )}
    </>
  );
};
