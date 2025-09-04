import { Metadata, ResolvedMetadata, ResolvingMetadata } from "next";

import { getCenterById } from "@/modules/centers/services";
import { CenterView } from "@/modules/centers/ui/view/centerView";

interface CenterPageProps {
  params: Promise<{
    centerId: string;
  }>;
}

export async function generateMetadata(
  { params }: CenterPageProps,
  parent: ResolvingMetadata
): Promise<Metadata | ResolvedMetadata> {
  // read route params
  const { centerId } = await params;

  const data = await getCenterById(centerId);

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
    title: `مرکز ${data.name}`,
    description: `صفحه مرکز ${data.name}`,
    applicationName: appName,
    openGraph: {
      title: `مرکز ${data.name}`,
      images: [
        data.picture ? "data:image/png;base64," + data.picture : "",
        ...previousImages,
      ],
    },
    twitter: {
      title: `مرکز ${data.name}`,
      images: [
        data.picture ? "data:image/png;base64," + data.picture : "",
        ...previousImages,
      ],
    },
  };
}

const CenterPage = async ({ params }: CenterPageProps) => {
  const { centerId } = await params;

  const data = await getCenterById(centerId);

  if (!data)
    return (
      <div className="h-[90vh] w-full flex items-center justify-center">
        <p className="text-xl text-center">اطلاعات مرکز مورد نظر یافت نشد</p>
      </div>
    );

  return <CenterView center={data} />;
};

export default CenterPage;
