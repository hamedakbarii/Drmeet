import React from "react";
import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { getDoctorById } from "@/modules/doctors/services";
import { ReceiveTurnView } from "@/modules/doctors/ui/view/receiveTurnView";

import { ReceiveTurnStage } from "@/constants/enums/receiveTurnSteps";

interface ReceiveTurnPageProps {
  params: Promise<{
    doctorId: string;
  }>;
  searchParams: Promise<{
    stage?: ReceiveTurnStage;
  }>;
}

export async function generateMetadata(
  { params }: ReceiveTurnPageProps,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  // read route params
  const { doctorId } = await params;

  const res = await getDoctorById(doctorId);

  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  if (!res || !res.data)
    return {
      title: `رزرو وقت دکتر`,
      description: `صفحه رزرو وقت دکتر`,
      applicationName: appName,
      openGraph: {
        images: previousImages,
      },
    };

  const { data } = res;

  return {
    title: `رزرو وقت دکتر ${data.fullName}`,
    description: `صفحه رزرو وقت دکتر ${data.fullName}`,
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

const ReceiveTurnPage = async ({
  params,
  searchParams,
}: ReceiveTurnPageProps) => {
  const { doctorId } = await params;
  const { stage } = await searchParams;

  const doctor = await getDoctorById(doctorId);

  if (!doctor) return null;

  return <ReceiveTurnView doctor={doctor} stage={stage} />;
};

export default ReceiveTurnPage;
