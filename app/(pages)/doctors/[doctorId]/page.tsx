import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { DoctorView } from "@/modules/doctors/ui/view/doctorView";
import { getDoctorById } from "@/modules/doctors/services";

interface DoctorPageProps {
  params: Promise<{
    doctorId: string;
  }>;
}

export async function generateMetadata(
  { params }: DoctorPageProps,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  // read route params
  const { doctorId } = await params;

  const data = await getDoctorById(+doctorId);

  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  if (!data)
    return {
      title: `دکتر`,
      description: `صفحه دکتر`,
      applicationName: appName,
      openGraph: {
        images: previousImages,
      },
    };

  return {
    title: `دکتر ${data.fullName}`,
    description: `صفحه دکتر ${data.fullName}`,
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

const DoctorPage = async ({ params }: DoctorPageProps) => {
  const { doctorId } = await params;

  const data = await getDoctorById(+doctorId);

  if (!data)
    return (
      <div className="h-full w-full">
        <p className="text-xl">اطلاعات پزشک مورد نظر یافت نشد</p>
      </div>
    );

  return <DoctorView doctor={data} />;
};

export default DoctorPage;
