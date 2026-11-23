import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import {
  getAppointmentSetting,
  getDoctorById,
} from "@/modules/doctors/services";

import { ReceiveTurnView } from "@/modules/doctors/ui/view/receiveTurnView";

interface ReceiveTurnPageProps {
  params: Promise<{
    doctorId: string;
  }>;
  searchParams: Promise<{
    centerId?: string;
  }>;
}

export async function generateMetadata(
  { params, searchParams }: ReceiveTurnPageProps,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  const { doctorId } = await params;
  const { centerId } = await searchParams;

  const data = await getDoctorById(+doctorId, centerId ? +centerId : undefined);

  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  if (!data)
    return {
      title: `رزرو وقت دکتر`,
      description: `صفحه رزرو وقت دکتر`,
      applicationName: appName,
      openGraph: {
        images: previousImages,
      },
    };

  return {
    title: `رزرو وقت دکتر ${data.fullName}`,
    description: `صفحه رزرو وقت دکتر ${data.fullName}`,
    applicationName: appName,
    openGraph: {
      title: `دکتر ${data.fullName}`,
      images: [
        data.picture ? "data:image/png;base64," + data.picture : "",
        ...previousImages,
      ],
    },
    twitter: {
      title: `دکتر ${data.fullName}`,
      images: [
        data.picture ? "data:image/png;base64," + data.picture : "",
        ...previousImages,
      ],
    },
  };
}

const ReceiveTurnPage = async ({ params, searchParams }: ReceiveTurnPageProps) => {
  const { doctorId } = await params;
  const { centerId } = await searchParams;

  const data = await getDoctorById(+doctorId, centerId ? +centerId : undefined);

  if (!data) return null;

  const selectedCenterId = centerId ? +centerId : data.centers[0]?.id;
  const appointmentSetting = selectedCenterId
    ? await getAppointmentSetting(selectedCenterId)
    : null;

  return (
    <ReceiveTurnView
      doctor={data}
      appointmentType={appointmentSetting?.appointmentType}
    />
  );
};

export default ReceiveTurnPage;
