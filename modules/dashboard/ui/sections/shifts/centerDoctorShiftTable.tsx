"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Paper,
  TableContainer,
  Table as TableMUI,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Collapse,
  Box,
  Typography,
} from "@mui/material";
import toast from "react-hot-toast";

import { cn } from "@/lib/cn";
import { toPersianDigits, toPersianTimes } from "@/lib/dateTimeHelper";
import { deleteDoctorShift } from "@/modules/dashboard/services";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { PopoverCol } from "@/common/ui/popoverCol";
import { BadgeUI } from "@/common/ui/badgeUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { AddCenterDoctorShift } from "./addCenterDoctorShift";
import { EditCenterDoctorShift } from "./editCenterDoctorShift";
import { useCenterDoctorShiftsCtx } from "../../context/shifts";

import { ICustomGetDoctorsShiftsResponse } from "../../context/shifts";
import { ICONS } from "@/constants/icons";
import { IColumn } from "@/common/ui/table/muiTable";
import { WeekDaysLabel } from "@/constants/enums/weekDays";
import {
  ShiftActivityStatus,
  ShiftActivityStatusLabels,
} from "@/constants/enums/shiftActivityStatus";
import { ShiftType, ShiftTypeLabel } from "@/constants/enums/shiftType";
import { IShift } from "../../context/shifts";

export const CenterDoctorShiftTable = () => {
  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const {
    states: { isLoading, shifts, selectedShift, doctorInfo },
    actions: { setSelectedShift },
    handlers: { getShifts },
  } = useCenterDoctorShiftsCtx();
  const confirm = useConfirm();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDelete = async (selectedShift: IShift | null) => {
    try {
      if (!selectedShift) return;

      await confirm({
        description: `آیا از حذف شیفت «${
          ShiftTypeLabel[selectedShift.shiftType]
        }» «${WeekDaysLabel[selectedShift.dayOfWeek]}» پزشک مطمئنید؟`,
      }).then(async () => {
        setIsSubmitting(true);

        const res = await deleteDoctorShift(selectedShift.shiftId);
        if (!res) return;

        const { message } = res;

        toast.success(message);
        getShifts();
        setSelectedShift(null);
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
    },
    {
      key: "shifts",
      dataIndex: "shifts",
      title: "شیفت‌ها",
    },
  ];
  const colapssibleColumns: IColumn<
    ICustomGetDoctorsShiftsResponse["shifts"][number]
  >[] = [
    {
      key: "shiftType",
      dataIndex: "shiftType",
      title: "",
      width: 40,
      render: (v: ShiftType, row) => (
        <div className="flex items-center justify-center">
          {v === ShiftType.Afternoon ? (
            <TooltipUI title="عصر">
              <ICONS.Sunset
                className={cn(
                  "w-5",
                  row?.startTime ? "text-amber-600" : " text-gray-400"
                )}
              />
            </TooltipUI>
          ) : (
            <TooltipUI title="صبح">
              <ICONS.Sun
                className={cn(
                  "w-5",
                  row?.startTime ? "text-yellow-600" : " text-gray-400"
                )}
              />
            </TooltipUI>
          )}
        </div>
      ),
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
      title: "زمان ویزیت (دقیقه)",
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
        // const isTarget = selectedShift
        //   ? r.shiftId === selectedShift.shiftId
        //   : false;
        const isTarget = false;

        return (
          <div className="flex justify-center gap-2">
            {isEdit ? (
              <>
                <TooltipUI title="ویرایش">
                  <ButtonUI
                    disabled={isTarget ? isSubmitting : false}
                    className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();

                      setSelectedShift(r);
                      setActions((prev) => ({
                        ...prev,
                        edit: true,
                      }));
                    }}
                  >
                    <ICONS.Edit className="text-sky-600 size-5 cursor-pointer" />
                  </ButtonUI>
                </TooltipUI>
                <TooltipUI title="حذف">
                  <ButtonUI
                    loading={isTarget ? isSubmitting : false}
                    className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();

                      setSelectedShift(r);
                      handleDelete(r);
                    }}
                  >
                    <ICONS.Remove className="text-rose-600 size-5 cursor-pointer" />
                  </ButtonUI>
                </TooltipUI>
              </>
            ) : (
              <TooltipUI title="افزودن">
                <button
                  className="!min-w-fit !p-1 !relative !z-10 !bg-transparent !border-none !shadow-none text-green-600 hover:text-green-600/50 transition-colors duration-300 cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    setSelectedShift(r);
                    setActions((prev) => ({
                      ...prev,
                      add: true,
                    }));
                  }}
                >
                  <ICONS.Add className="size-5" />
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

  const Row = useCallback((props: { row: ICustomGetDoctorsShiftsResponse }) => {
    const { row } = props;
    const [open, setOpen] = useState(false);

    const morningShift = row.shifts.find(
      (s) => s.shiftType === ShiftType.Morning
    );
    const afterNoonShift = row.shifts.find(
      (s) => s.shiftType === ShiftType.Afternoon
    );

    return (
      <>
        <TableRow
          sx={{ "& > *": { borderBottom: "unset" } }}
          className="!shadow-none"
        >
          <TableCell className="!border-none">
            <IconButton
              aria-label="expand row"
              size="small"
              onClick={() => setOpen(!open)}
            >
              {open ? <ICONS.ChevronUp /> : <ICONS.ChevronDown />}
            </IconButton>
          </TableCell>
          <TableCell className="!border-none !text-center">
            {WeekDaysLabel[row.dayOfWeek]}
          </TableCell>
          <TableCell className="!border-none !text-center">
            <div className="flex justify-center gap-3">
              <TooltipUI
                title={
                  morningShift?.startTime
                    ? `صبح: ${toPersianTimes(
                        morningShift.startTime
                      )} - ${toPersianTimes(morningShift.endTime!)}`
                    : "شیفت صبح ندارید"
                }
              >
                <ICONS.Sun
                  className={cn(
                    "w-5",
                    morningShift?.startTime
                      ? "text-yellow-600"
                      : " text-gray-400"
                  )}
                />
              </TooltipUI>
              <TooltipUI
                title={
                  afterNoonShift?.startTime
                    ? `عصر: ${toPersianTimes(
                        afterNoonShift.startTime
                      )} - ${toPersianTimes(afterNoonShift.endTime!)}`
                    : "شیفت عصر ندارید"
                }
              >
                <ICONS.Sunset
                  className={cn(
                    "w-5",
                    afterNoonShift?.startTime
                      ? "text-amber-600"
                      : " text-gray-400"
                  )}
                />
              </TooltipUI>
            </div>
          </TableCell>
        </TableRow>
        <TableRow className="!border-none">
          <TableCell className="!py-0" colSpan={6}>
            <Collapse in={open} timeout="auto" unmountOnExit>
              <Box sx={{ margin: 1 }}>
                <Typography variant="h6" gutterBottom component="div">
                  {WeekDaysLabel[row.dayOfWeek]}
                </Typography>
                <TableMUI size="small" aria-label="purchases">
                  <TableHead>
                    <TableRow>
                      {colapssibleColumns.map((c) => (
                        <TableCell
                          key={c.key}
                          width={c.width}
                          align={c.align || "center"}
                          sx={{
                            width: c.width,
                            zIndex: c.sticky ? 10 : 2,
                            backgroundColor: "inherit",
                          }}
                          variant="head"
                          className={"!px-1 !bg-[#ecf0ff] group"}
                        >
                          {c.title}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {row.shifts.map((s, index) => (
                      <TableRow key={index}>
                        {colapssibleColumns.map((cell) => (
                          <TableCell
                            className={"!p-2.5 !border-0"}
                            key={cell.key}
                            variant="body"
                            width={cell.width}
                            align={cell.align || "center"}
                            sx={{
                              width: cell.width,
                              position: cell.sticky ? "sticky" : undefined,
                              backgroundColor: "inherit",
                            }}
                            {...cell.bodyprops}
                          >
                            {cell.render
                              ? cell.render(
                                  s[cell.dataIndex as keyof IShift],
                                  s,
                                  shifts?.findIndex((s, index) => {
                                    if (s.dayOfWeek === row.dayOfWeek) {
                                      const targetShift = s.shifts.find((s) =>
                                        row.shifts.some(
                                          (shift) => shift.shiftId === s.shiftId
                                        )
                                      );
                                      if (!targetShift) return -1;

                                      return index;
                                    }

                                    return -1;
                                  }) || 0
                                )
                              : s[cell.dataIndex as keyof IShift]}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </TableMUI>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
      </>
    );
  }, []);

  return (
    <>
      <TableContainer
        component={Paper}
        className="!relative !shadow-none !border !border-gray-300 !h-full"
      >
        {isLoading && (
          <ICONS.Loader className="size-8 animate-spin absolute top-1/2 -translate-y-1/2 right-1/2 translate-x-1/2" />
        )}
        <TableMUI
          aria-label="collapsible table"
          className="border-none !shadow-none"
        >
          <TableHead>
            <TableRow>
              <TableCell>{`شیفت‌های دکتر ${doctorInfo?.fullName}`}</TableCell>
              {columns.map((c) => (
                <TableCell key={c.key} className="!text-center">
                  {c.title}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody className="!border-none">
            {shifts?.map((row) => (
              <Row key={row.dayOfWeek} row={row} />
            ))}
          </TableBody>
        </TableMUI>
      </TableContainer>

      {actions.add && selectedShift && (
        <AddCenterDoctorShift
          onClose={() => {
            setSelectedShift(null);
            setActions((prev) => ({ ...prev, add: false }));
          }}
        />
      )}

      {actions.edit && selectedShift && (
        <EditCenterDoctorShift
          onClose={() => {
            setSelectedShift(null);
            setActions((prev) => ({ ...prev, edit: false }));
          }}
        />
      )}
    </>
  );
};
