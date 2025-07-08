import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { DoctorView } from "@/modules/doctors/ui/view/doctorView";

import { doctors } from "@/constants/fakeData";
import { Doctor_Services } from "@/services/doctors";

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

  const { getDoctorById } = new Doctor_Services();

  const { data } = await getDoctorById(doctorId);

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
    title: `دکتر ${data.firstName} ${data.lastName}`,
    description: `صفحه دکتر ${data.firstName} ${data.lastName}`,
    applicationName: appName,
    openGraph: {
      images: [data.picture ?? "", ...previousImages],
    },
  };
}

const DoctorPage = async ({ params }: DoctorPageProps) => {
  const { getDoctorById } = new Doctor_Services();

  const { doctorId } = await params;

  const { data } = await getDoctorById(doctorId);

  if (!data)
    return (
      <div className="h-full w-full">
        <p className="text-xl">اطلاعات پزشک مورد نظر یافت نشد</p>
      </div>
    );

  return <DoctorView doctor={data} />;
};

export default DoctorPage;
