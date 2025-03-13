"use client";

import { GridColDef } from "@mui/x-data-grid";
import { Box } from "@mui/material";

import { doctors } from "@/constants/fakeData";
import { DataGridUI } from "@/components/ui/dataGridUI";
import { useState } from "react";

const calculateAge = (bDate: string) => {
  const birthDate = new Date(bDate);
  const currentDate = new Date();
  let age = currentDate.getFullYear() - birthDate.getFullYear();
  const monthDifference = currentDate.getMonth() - birthDate.getMonth();

  // Adjust age if the birthday hasn't occurred yet this year
  if (
    monthDifference < 0 ||
    (monthDifference === 0 && currentDate.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

const rows = [
  ...doctors.map((d) => ({
    id: d.id,
    firstName: d.firstName,
    lastName: d.lastName,
    age: calculateAge(d.birthDate),
    bio: d.bio,
  })),
];

const columns: GridColDef<(typeof rows)[number]>[] = [
  { field: "id", headerName: "کد", width: 100, filterable: false },
  {
    field: "firstName",
    headerName: "نام",
    width: 150,
    filterable: false,
  },
  {
    field: "lastName",
    headerName: "نام خانوادگی",
    width: 150,
    filterable: false,
  },
  {
    field: "age",
    headerName: "سن",
    sortable: true,
    width: 110,
    filterable: false,
  },
  {
    field: "bio",
    headerName: "بیو",
    width: 160,
    filterable: false,
  },
];

export const PatientAppointments = () => {
  const [pageNumber, setPageNumber] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(2);
  return (
    <div
className="w-auto h-auto"
    >
      <DataGridUI
        rows={rows}
        columns={columns}
        pageNumber={pageNumber}
        pageSize={pageSize}
        onPaginate={({ page, pageSize }) => {
          setPageNumber(page + 1);
          setPageSize(pageSize);
        }}
      />
    </div>
  );
};
