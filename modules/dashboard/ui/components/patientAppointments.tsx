"use client";

import { useEffect, useState } from "react";
import { GridColDef } from "@mui/x-data-grid";
import { Box, Skeleton } from "@mui/material";

import { DataGridUI } from "@/components/ui/dataGridUI";

import { doctors } from "@/constants/fakeData";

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

const height = "450px";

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
  const [pageSize, setPageSize] = useState<number>(5);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (isMounted) return;

    setIsMounted(true);
  }, []);

  return !isMounted ? (
    <GridSkeleton />
  ) : (
    <Box
      sx={{
        position: "relative",
        flex: 1,
        overflow: "hidden",
        height,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      >
        <Box sx={{ flex: 1, width: "100%", height }}>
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
        </Box>
      </Box>
    </Box>
  );
};

const GridSkeleton = () => (
  <Skeleton variant="rectangular" className="!w-full !h-[450px]" />
);
