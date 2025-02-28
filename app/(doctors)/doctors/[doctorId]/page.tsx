interface DoctorPageProps {
  params: Promise<{
    doctorId: string;
  }>;
}

const DoctorPage = async ({ params }: DoctorPageProps) => {
  const { doctorId } = await params;

  console.log(doctorId);
  return <div>DoctorPage</div>;
};

export default DoctorPage;
