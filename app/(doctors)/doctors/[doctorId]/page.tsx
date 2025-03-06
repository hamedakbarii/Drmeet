import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { DoctorView } from "@/modules/doctors/ui/view/doctorView";

import { doctors } from "@/constants/fakeData";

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

  // TODO: Fetch DoctorById
  const doctor: (typeof doctors)[number] = await new Promise((resolve) => {
    const doctor = doctors.find((d) => d.id === +doctorId)!;
    resolve(doctor);
  });

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  return {
    title: `دکتر ${doctor.firstName} ${doctor.lastName}`,
    description: `صفحه دکتر ${doctor.firstName} ${doctor.lastName}`,
    applicationName: appName,
    openGraph: {
      images: [doctor.picture ?? "", ...previousImages],
    },
  };
}

const DoctorPage = async ({ params }: DoctorPageProps) => {
  const { doctorId } = await params;

  return <DoctorView doctorId={doctorId} />;
};

export default DoctorPage;
