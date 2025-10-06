"use client";

import Image from "next/image";
import { useEffect } from "react";
import toast from "react-hot-toast";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import {
  deleteCenterDoctorFromDepartment,
  deleteDoctorShift,
  toggleCenterDoctorStatus,
  updateDoctorAvailableServices,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useConfirm } from "@/common/ui/confirmUI";
import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";
import { ToggleButton } from "@/common/ui/toggleButton";

import { useCenterDoctorsCtx } from "../../context/centerDoctors";
import { DepartmentButton } from "./departmentButton";
import { ShiftsButton } from "./shiftsButton";
import { ServicesButton } from "./servicesButton";

import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import { Gender, IGender } from "@/constants/enums/gender";
import { IGetCenterDoctorsResponse } from "@/common/services/models/IGetCenterDoctorsResponse";
import { User } from "@/constants/enums/user";

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, doctorsList, pageNumber },
    actions: { setPageNumber, setSelectedDoctor, setActions },
    handlers: { getCenterDoctorsList },
  } = useCenterDoctorsCtx();
  const confirm = useConfirm();

  const handleToggle = async (doctorId: string, signal: AbortSignal) => {
    if (!userInfo || User.Center !== userInfo.userType)
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );

    const res = await toggleCenterDoctorStatus(
      {
        centerId: userInfo.user.id,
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
        { doctorId, departmanId }: { departmanId: number; doctorId: string },
        { signal }
      ) => {
        if (!userInfo || User.Center !== userInfo.userType)
          return console.error(
            "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
          );

        const res = await deleteCenterDoctorFromDepartment(
          {
            CenterId: userInfo.user.id,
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
      async ({ shiftId }: { shiftId: string }, { signal }) => {
        if (!userInfo || User.Center !== userInfo.userType)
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

  const { isPending: isDeletingService, onSubmit: onDeleteService } =
    useAbortableCall(
      async (
        { services, doctorId }: { services: string[]; doctorId: string },
        { signal }
      ) => {
        if (!userInfo || User.Center !== userInfo.userType)
          return console.error(
            "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
          );

        const res = await updateDoctorAvailableServices(
          {
            centerId: userInfo.user.id,
            doctorId,
            servicesAvailableId: services,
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

  const handleRemoveDepartment = async (
    departmanId: number,
    doctorId: string
  ) => {
    await confirm({
      description: "آیا از حذف پزشک از این بخش مطمئنید؟",
    }).then(async () => {
      if (!userInfo || User.Center !== userInfo.userType)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      onDeleteDepartment({
        departmanId,
        doctorId,
      });
    });
  };

  const handleRemoveShift = async (shiftId: string) => {
    await confirm({
      description: "آیا از حذف شیفت پزشک مطمئنید؟",
    }).then(async () => {
      if (!userInfo || User.Center !== userInfo.userType)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      onDeleteShift({
        shiftId,
      });
    });
  };

  const handleRemoveService = async (
    doctorId: string,
    serviceId: string,
    servicesList: IGetCenterDoctorsResponse["list"][number]["services"]
  ) => {
    await confirm({
      description: "آیا از حذف خدمت پزشک مطمئنید؟",
    }).then(async () => {
      if (!userInfo || User.Center !== userInfo.userType)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      const services = servicesList
        .filter((s) => s.id !== serviceId)
        .map((s) => s.id);

      onDeleteService({
        doctorId,
        services,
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
              <Image
                fill
                src={"data:image/png;base64," + v}
                alt={row.fullName}
              />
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
      render: (v) => toPersianDigits(v),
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
          handleAdd={() => handleAddDepartment(r)}
          handleRemove={(departmentId) =>
            handleRemoveDepartment(departmentId, r.id)
          }
        />
      ),
    },
    {
      key: "shifts",
      dataIndex: "shifts",
      title: "شیفت",
      width: 80,
      render: (v, r) => (
        <ShiftsButton
          doctorId={r.id}
          disabled={isDeletingShift}
          shifts={v}
          handleRemove={handleRemoveShift}
        />
      ),
    },
    {
      key: "services",
      dataIndex: "services",
      title: "خدمات",
      width: 80,
      render: (v, r) => (
        <ServicesButton
          disabled={isDeletingService}
          doctorId={r.id}
          handleRemove={(serviceId) =>
            handleRemoveService(r.id, serviceId, r.services)
          }
          services={v}
        />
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
