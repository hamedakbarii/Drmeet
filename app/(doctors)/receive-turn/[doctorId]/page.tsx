import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { getDoctorById } from "@/modules/doctors/services";
import { ReceiveTurnView } from "@/modules/doctors/ui/view/receiveTurnView";

interface ReceiveTurnPageProps {
  params: Promise<{
    doctorId: string;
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

const ReceiveTurnPage = async ({ params }: ReceiveTurnPageProps) => {
  const { doctorId } = await params;

  const doctor = await getDoctorById(doctorId);

  if (!doctor) return null;

  return <ReceiveTurnView doctor={doctor} />;
};

export default ReceiveTurnPage;
