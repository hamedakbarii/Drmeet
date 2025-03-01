import Image from "next/image";

import { Stars } from "../../../doctorsSections/listSection/components/stars";

import { ICONS } from "@/constants/icons";
import { doctors } from "@/constants/fakeData";

interface DoctorInfoProps {
  doctor: (typeof doctors)[number];
}

export const DoctorInfo = ({ doctor }: DoctorInfoProps) => {
  const doctorInfos = [
    {
      id: 1,
      label: "شماره نظام پزشکی",
      value: doctor.medicalSystemCode,
      icon: ICONS.IdCard,
    },
    {
      id: 2,
      label: "سوابق تحصیلی",
      value: doctor.educationHistory,
      icon: ICONS.Graduation,
    },
    {
      id: 3,
      label: "سوابق تحصیلی",
      value: doctor.knowledgeHistory,
      icon: ICONS.Knowledge,
    },
    {
      id: 4,
      label: "بیمارستان ها",
      value: doctor.workPlaces.join("، "),
      icon: ICONS.Hospital,
    },
    {
      id: 5,
      label: "نظرات ثبت شده",
      value: doctor.comment.length.toLocaleString("fa"),
      icon: ICONS.Chat,
    },
    {
      id: 6,
      label: "منطقه",
      value: doctor.location,
      icon: ICONS.Location,
    },
  ];

  return (
    <section className="bg-gray-100 rounded-xl p-2 space-y-3">
      <div className="flex gap-5">
        <div className="!space-y-2 w-fit">
          <div className="relative">
            <Image
              src={doctor.picture ?? "/images/doctorAvatar/men.png"}
              alt="doctor-img"
              width={100}
              height={100}
            />
          </div>
          <div className="flex items-center justify-center">
            <Stars doctorId={doctor.id} defaultRate={doctor.rate} />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-gray-50 text-sm bg-[#0095de] rounded-full px-3 py-1.5">
            {doctor.expertise}
          </p>
          <p className="font-semibold">
            {`${doctor.firstName} ${doctor.lastName}`}
          </p>
          <p className="text-gray-500">{doctor.expertise}</p>
          <span className="flex items-center justify-start gap-1">
            <ICONS.User className="size-5" />
            <p className="text-lg">{doctor.rate.toLocaleString("fa")}</p>
          </span>
        </div>
      </div>

      <div className="space-y-1">
        {doctorInfos.map(({ id, label, value, icon: Icon }) => (
          <div key={id}>
            <span className="text-gray-600 space-x-1">
              <Icon className="inline-block size-6" />
              <p className="inline-block text-[17px]">{`${label} : ${value}`}</p>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
