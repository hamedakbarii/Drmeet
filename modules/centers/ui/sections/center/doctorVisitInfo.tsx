interface DoctorVisitInfoProps {
  doctorId?: string;
}

export const DoctorVisitInfo = async ({ doctorId }: DoctorVisitInfoProps) => {
  if (!doctorId) return null;

  return (
    <div className="space-y-5">
      <div className="rounded-xl p-3 bg-gray-100 text-center space-y-2">
        <p className="text-lg text-gray-500">نزدیک ترین نوبت برای مراجعه</p>
        {/* <h1 className="text-2xl font-semibold">{`${dayName} ${(+day).toLocaleString(
          "fa-IR"
        )} ${monthName} ${year} - ${hour}:${minute}`}</h1> */}
        <p className="text-lg text-gray-700">
          {`میانگین زمان انتظار تا ویزیت : ${(5).toLocaleString(
            "fa-IR"
          )} دقیقه`}
        </p>

        {/* <ReserveTime doctorId={doctor.id} />*/}

        {/* <ReserveTime
          doctor={{
            id: doctor.id,
            name: doctor.fullName,
            centers: doctor.centers,
          }}
        /> */}
      </div>
      <div className="rounded-xl px-14 py-10 bg-gray-100 text-center space-y-2">
        <div className="text-lg text-gray-500 flex items-center justify-between">
          <h3>مبلغ مشاوره متنی</h3>
          {/* <p className="font-semibold text-slate-700">
            {doctor.textConsultation
              ? `${doctor.textConsultation.price.toLocaleString("fa")} ريال`
              : "نا مشخص"}
          </p> */}
        </div>
        {/* {doctor.textConsultation?.isAvailable ? (
          <Link href={`/chat/${doctor.id}`}>
            <ButtonUI className="!bg-sky-600 hover:!bg-sky-500 !text-sm !p-3 !rounded-xl !mt-5">
              مشاوره متنی
            </ButtonUI>
          </Link>
        ) : (
          <ButtonUI
            disabled
            className="!bg-sky-600 hover:!bg-sky-500 disabled:!bg-sky-600/30 !cursor-not-allowed !text-sm !p-3 !rounded-xl !mt-5"
          >
            مشاوره متنی
          </ButtonUI>
        )} */}
      </div>
      {/* {doctor.onlineVisit && (
        <div className="rounded-xl px-14 py-10 bg-gray-100 text-center space-y-2">
          <div className="text-lg text-gray-500 flex items-center justify-between">
            <h3>مبلغ مشاوره تلفنی</h3>
            <p className="font-semibold text-slate-700">
              {doctor.telephoneConsultation
                ? `${doctor.telephoneConsultation?.price.toLocaleString(
                    "fa-IR"
                  )} ريال`
                : "نا مشخص"}
            </p>
          </div>
          {doctor.telephoneConsultation?.isAvailable ? (
            <Link href={`/chat/${doctor.id}`}>
              <ButtonUI className="!bg-pink-600 hover:!bg-pink-500 !text-sm !p-3 !rounded-xl !mt-5">
                مشاوره تلفنی
              </ButtonUI>
            </Link>
          ) : (
            <ButtonUI
              disabled
              className="!bg-pink-600 hover:!bg-pink-500 disabled:!bg-pink-600/30 disabled:!cursor-not-allowed !text-sm !p-3 !rounded-xl !mt-5"
            >
              مشاوره تلفنی
            </ButtonUI>
          )}
        </div>
      )} */}
    </div>
  );
};
