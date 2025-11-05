import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { getDoctorById } from "@/modules/doctors/services";

// TODO: Move it to separate folder @/modules/receiveTurn/ui/view/receiveTurnView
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

  const data = await getDoctorById(+doctorId);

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

const ReceiveTurnPage = async ({ params }: ReceiveTurnPageProps) => {
  const { doctorId } = await params;

  const data = await getDoctorById(+doctorId);

  if (!data) return null;

  return <ReceiveTurnView doctor={data} />;
};

export default ReceiveTurnPage;
