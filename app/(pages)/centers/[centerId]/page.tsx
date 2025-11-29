import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { getCenterById } from "@/modules/centers/services";

import { CenterView } from "@/modules/centers/ui/view/centerView";

interface CenterPageProps {
  params: Promise<{
    centerId: string;
  }>;
  searchParams: Promise<{
    doctorId?: string;
    departmentId?: string;
    serviceId?: string;
  }>;
}

export async function generateMetadata(
  { params }: CenterPageProps,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  // read route params
  const { centerId } = await params;

  const data = await getCenterById(+centerId);

  const previousImages = (await parent).openGraph?.images || [];
  const appName = (await parent).applicationName;

  if (!data)
    return {
      title: `مرکز`,
      description: `صفحه مرکز`,
      applicationName: appName,
      openGraph: {
        images: previousImages,
      },
    };

  const { center, picture } = data;

  return {
    title: `مرکز ${center.name}`,
    description: `صفحه مرکز ${center.name}`,
    applicationName: appName,
    openGraph: {
      title: `مرکز ${center.name}`,
      images: picture
        ? [
            ...picture.map((p) => `data:image/png;base64,${p}`),
            ...previousImages,
          ]
        : previousImages,
    },
    twitter: {
      title: `مرکز ${center.name}`,
      images: picture
        ? [
            ...picture.map((p) => `data:image/png;base64,${p}`),
            ...previousImages,
          ]
        : previousImages,
    },
  };
}

const CenterPage = async ({ params, searchParams }: CenterPageProps) => {
  const { centerId } = await params;
  const { doctorId, departmentId, serviceId } = await searchParams;

  const data = await getCenterById(+centerId);

  if (!data)
    return (
      <div className="h-[90vh] w-full flex items-center justify-center">
        <p className="text-xl text-center">اطلاعات مرکز مورد نظر یافت نشد</p>
      </div>
    );

  return (
    <CenterView
      centerData={data}
      doctorId={doctorId}
      departmentId={departmentId}
      serviceId={serviceId}
    />
  );
};

export default CenterPage;
