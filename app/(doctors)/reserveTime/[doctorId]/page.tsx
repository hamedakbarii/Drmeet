import React from "react";
import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { getDoctorById } from "@/modules/doctors/services";

import { ReserveTimeLayout } from "@/modules/doctors/ui/layout/reserveTimeLayout";

interface ReserveTimePageProps {
  params: Promise<{
    doctorId: string;
  }>;
}

export async function generateMetadata(
  { params }: ReserveTimePageProps,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  // read route params
  const { doctorId } = await params;

  const res = await getDoctorById(doctorId);

  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  if (!res || !res.data)
    return {
      title: `دکتر`,
      description: `صفحه دکتر`,
      applicationName: appName,
      openGraph: {
        images: previousImages,
      },
    };

    const {data} = res

  return {
    title: `دکتر ${data.fullName}`,
    description: `صفحه دکتر ${data.fullName}`,
    applicationName: appName,
    openGraph: {
      title: `دکتر ${data.fullName}`,
      images: [data.picture ?? "", ...previousImages],
    },
    twitter: {
      title: `دکتر ${data.fullName}`,
      images: [data.picture ?? "", ...previousImages],
    },
  };
}

const ReserveTimePage = async ({ params }: ReserveTimePageProps) => {
  const { doctorId } = await params;

  const doctor = await getDoctorById(doctorId);

  if(!doctor) return null

  return <ReserveTimeLayout doctor={doctor} />;
};

export default ReserveTimePage;
