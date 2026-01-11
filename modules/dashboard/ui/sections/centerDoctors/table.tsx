"use client";

import Image from "next/image";
import { useEffect } from "react";
import toast from "react-hot-toast";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import {
  deleteCenterDoctorFromDepartment,
  deleteDoctorShift,
  toggleCenterDoctorStatus,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useConfirm } from "@/common/ui/confirmUI";
import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";
import { ToggleButton } from "@/common/ui/toggleButton";

import { useCenterDoctorsCtx } from "../../context/centerDoctors";
import { DepartmentButton } from "./departmentButton";
import { ShiftButton } from "./shiftButton";

import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import { Gender, IGender } from "@/constants/enums/gender";
import { IGetCenterDoctorsResponse } from "@/common/services/models/IGetCenterDoctorsResponse";
import { User } from "@/constants/enums/user";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const pathname = usePathname();
  const {
    states: { isLoading, doctorsList, pageNumber, selectedDoctor },
    actions: { setPageNumber, setSelectedDoctor, setActions },
    handlers: { getCenterDoctorsList },
  } = useCenterDoctorsCtx();
  const confirm = useConfirm();

  const handleToggle = async (doctorId: number, signal: AbortSignal) => {
    if (
      !workPlace ||
      !workPlace.centerId ||
      !userInfo ||
      !userInfo.userRoles.includes(User.Center)
    )
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );

    const { centerId } = workPlace;

    const res = await toggleCenterDoctorStatus(
      {
        centerId,
        doctorId,
      },
      { signal }
    );
    if (!res) return;

    const { message } = res;

    toast.success(message);
    getCenterDoctorsList();
  };

  const handleAddDepartment = (
    selectedDoctor: IGetCenterDoctorsResponse["list"][number]
  ) => {
    setSelectedDoctor(selectedDoctor);
    setActions((prev) => ({ ...prev, edit: true }));
  };

  const { isPending: isDeletingDepartment, onSubmit: onDeleteDepartment } =
    useAbortableCall(
      async (
        { doctorId, departmanId }: { departmanId: number; doctorId: number },
        { signal }
      ) => {
        if (
          !workPlace ||
          !workPlace.centerId ||
          !userInfo ||
          !userInfo.userRoles.includes(User.Center)
        )
          return console.error(
            "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
          );

        const { centerId } = workPlace;

        const res = await deleteCenterDoctorFromDepartment(
          {
            CenterId: centerId,
            DepartmanId: departmanId,
            DoctorId: doctorId,
          },
          { signal }
        );
        if (!res) return;

        const { message } = res;
        return message;
      },
      async (message) => {
        if (typeof message === "string") toast.success(message);

        setSelectedDoctor(null);
        await getCenterDoctorsList();
      },
      (error) => console.log("ERROR_IN_DELETING_DOCTOR_FROM_DEPARTMENT", error)
    );

  const { isPending: isDeletingShift, onSubmit: onDeleteShift } =
    useAbortableCall(
      async ({ shiftId }: { shiftId: number }, { signal }) => {
        if (
          !workPlace ||
          !workPlace.centerId ||
          !userInfo ||
          !userInfo.userRoles.includes(User.Center)
        )
          return console.error(
            "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
          );

        const res = await deleteDoctorShift(shiftId, { signal });
        if (!res) return;

        const { message } = res;
        return message;
      },
      async (message) => {
        if (typeof message === "string") toast.success(message);

        setSelectedDoctor(null);
        await getCenterDoctorsList();
      },
      (error) => console.log("ERROR_IN_DELETING_DOCTOR_FROM_DEPARTMENT", error)
    );

  const handleRemoveDepartment = async (
    departmanId: number,
    doctorId: number
  ) => {
    await confirm({
      description: "آیا از حذف پزشک از این بخش مطمئنید؟",
    }).then(async () => {
      await onDeleteDepartment({
        departmanId,
        doctorId,
      });
    });
  };

  const handleRemoveShift = async (shiftId: number) => {
    await confirm({
      description: "آیا از حذف شیفت پزشک مطمئنید؟",
    }).then(async () => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      onDeleteShift({
        shiftId,
      });
    });
  };

  const columns: IColumn<IGetCenterDoctorsResponse["list"][number]>[] = [
    {
      key: "picture",
      dataIndex: "picture",
      title: "تصویر",
      width: 60,
      render: (v: string | null, row) => (
        <div className="flex justify-center">
          {v ? (
            <div className="relative size-10 rounded-full overflow-hidden">
              <Image fill src={BASE_URL + v} alt={row.fullName} />
            </div>
          ) : (
            <ICONS.NoImage className="text-gray-500" />
          )}
        </div>
      ),
    },
    {
      key: "fullName",
      dataIndex: "fullName",
      title: "نام",
      width: 120,
      render: (v) => <PopoverCol title={v} maxLengthValue={40} />,
    },
    {
      key: "expertiseName",
      dataIndex: "expertiseName",
      title: "تخصص",
      width: 80,
      render: (v) => <PopoverCol title={v} maxLengthValue={40} />,
    },
    {
      key: "gender",
      dataIndex: "gender",
      title: "جنسیت",
      width: 60,
      render: (v: IGender) =>
        v === Gender.Male ? "مرد" : v === Gender.Female ? "زن" : "نامشخص",
    },
    {
      key: "phoneNumber",
      dataIndex: "phoneNumber",
      title: "تلفن",
      width: 80,
      render: (v) => (!!v ? toPersianDigits(v) : "-"),
    },
    {
      key: "shifts",
      dataIndex: "shifts",
      title: "شیفت",
      width: 80,
      render: (v, r) => (
        <ShiftButton
          disabled={isDeletingShift}
          shifts={v}
          doctorId={r.id}
          handleRemove={handleRemoveShift}
        />
      ),
    },
    {
      key: "departments",
      dataIndex: "departments",
      title: "بخش",
      width: 80,
      render: (v, r) => (
        <DepartmentButton
          disabled={isDeletingDepartment}
          departments={v}
          doctorId={r.id}
          handleAdd={() => handleAddDepartment(r)}
          handleRemove={(departmentId) =>
            handleRemoveDepartment(departmentId, r.id)
          }
        />
      ),
    },
    {
      key: "services",
      dataIndex: "services",
      title: "خدمات",
      width: 80,
      render: (v, r) => (
        <Link
          href={`${pathname}/services/${r.id}`}
          className="block w-fit mx-auto"
        >
          <ICONS.Services className="text-secondary hover:text-secondary/50 transition-colors duration-300" />
        </Link>
      ),
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      width: 70,
      render: (v: boolean, r) => (
        <div className="flex justify-center">
          <ToggleButton
            currentStatus={v}
            onToggle={(_, signal) => handleToggle(r.id, signal)}
          />
        </div>
      ),
    },
  ];

  useEffect(() => {
    getCenterDoctorsList();
  }, [pageNumber]);

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedDoctor}
      loading={isLoading}
      columns={columns}
      data={doctorsList?.list || []}
      pageNumber={doctorsList?.pagination.pageNumber}
      totalPages={doctorsList?.pagination.totalPages}
      totalCount={doctorsList?.pagination.totalCount}
      pageSize={doctorsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedDoctor(r)}
    />
  );
};
