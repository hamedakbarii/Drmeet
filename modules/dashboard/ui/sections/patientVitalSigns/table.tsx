"use client";

import { useEffect } from "react";

import { toPersianDigits, ToShamsiDate } from "@/lib/dateTimeHelper";

import MuiTable from "@/common/ui/table/muiTable";

import { usePatientVitalSignsCtx } from "../../context/patientVitalSigns";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientVitalSignsResponse } from "@/modules/dashboard/services/models/IGetPatientVitalSignsResponse";

export const Table = () => {
  const {
    states: { isLoading, vitalSignsList, pageNumber },
    actions: { setPageNumber, setSelectedVitalSign },
    handlers: { getVitalSignsList },
  } = usePatientVitalSignsCtx();

  useEffect(() => {
    getVitalSignsList();
  }, [pageNumber]);

  const columns: IColumn<IGetPatientVitalSignsResponse["list"][number]>[] = [
    {
      key: "patientId",
      dataIndex: "patientId",
      title: "کد بیمار",
      render: (v: number) => toPersianDigits(v),
    },
    {
      key: "vitalSignDate",
      dataIndex: "vitalSignDate",
      title: "تاریخ مراجعه",
      render: (v: string) => ToShamsiDate(v),
    },
    {
      key: "createDate",
      dataIndex: "createDate",
      title: "تاریخ ثبت",
      render: (v: string) => ToShamsiDate(v),
    },
    {
      key: "doctorName",
      dataIndex: "doctorName",
      title: "نام پزشک",
    },
    {
      key: "Height",
      dataIndex: "Height",
      title: "قد(cm)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "Weight",
      dataIndex: "Weight",
      title: "وزن(kg)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "BMI",
      dataIndex: "BMI",
      title: "BMI",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "SysBP ",
      dataIndex: "SysBP ",
      title: "SysBP",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "DiasBP",
      dataIndex: "DiasBP",
      title: "DiasBP",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "Pulse",
      dataIndex: "Pulse",
      title: "ضربان قلب(bpm)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "BodyTemperature",
      dataIndex: "BodyTemperature",
      title: "دمای بدن(°C)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "BloodGlucose",
      dataIndex: "BloodGlucose",
      title: "قند خون(mg/dL)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "Triglyceride",
      dataIndex: "Triglyceride",
      title: "تری‌گلیسیرید(mg/dL)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "BreathingRate",
      dataIndex: "BreathingRate",
      title: "نرخ تنفس(beat/min)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "AroundTheHead",
      dataIndex: "AroundTheHead",
      title: "دور سر(cm)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "Waist",
      dataIndex: "Waist",
      title: "دور کمر(cm)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
  ];

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={vitalSignsList?.list || []}
      pageNumber={vitalSignsList?.pagination.pageNumber}
      totalPages={vitalSignsList?.pagination.totalPages}
      totalCount={vitalSignsList?.pagination.totalCount}
      pageSize={vitalSignsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedVitalSign(r)}
    />
  );
};
