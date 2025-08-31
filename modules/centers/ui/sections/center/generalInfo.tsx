import { toPersianDigits, ToShamsiDate } from "@/lib/dateTimeHelper";
import { IGetCenterByIdResponse } from "@/modules/centers/services/models/IGetCenterByIdResponse";

interface GeneralInfoProps {
  center: IGetCenterByIdResponse;
}

export const GeneralInfo = ({ center }: GeneralInfoProps) => {
  return (
    <div className="flex justify-center gap-4">
      <div className="space-y-2">
        <h3 className="text-center text-lg font-semibold text-secondary/70">
          اطلاعات مرکز
        </h3>
        <hr className="text-secondary/50" />

        <div className="grid grid-cols-1 sm:grid-cols-2 justify-center items-center gap-x-5 gap-y-2">
          <div className="flex items-center gap-1.5">
            <p>نام مرکز:</p>
            <h1 className="text-lg">{center.name}</h1>
          </div>
          <div className="flex items-center gap-1.5">
            <p>مدیر مرکز:</p>
            <p>{center.adminName}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <p>استان:</p>
            {/* TODO: Add provinceName */}
            <p>{center.provinceId}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <p>شهر:</p>
            {/* TODO: Add cityName */}
            <p>{center.cityId}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <p>منطقه:</p>
            <p>{center.region}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <p>تاریخ تاسیس:</p>
            <p>
              {center.dateOfEstablishment
                ? ToShamsiDate(center.dateOfEstablishment, "date")
                : "نامشخص"}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <p>نشانی:</p>
            <p>{center.address}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <p>توضیحات:</p>
            <p>{center.description}</p>
          </div>
          <div className="flex items-center gap-1.5 col-span-2">
            <p>معرفی مرکز:</p>
            <p>{center.bio}</p>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="text-center text-lg font-semibold text-secondary/70">
          پل ارتباطی
        </h3>
        <hr className="text-secondary/50" />

        <div className="grid grid-cols-1 sm:grid-cols-2 justify-center items-center gap-x-5 gap-y-2">
          {center.phoneNumber && (
            <div className="flex items-center gap-1.5">
              <p>تلفن همراه:</p>
              <h1 className="text-lg">{toPersianDigits(center.phoneNumber)}</h1>
            </div>
          )}
          {center.phone && (
            <div className="flex items-center gap-1.5">
              <p>تلفن:</p>
              <p>{toPersianDigits(center.phone)}</p>
            </div>
          )}
          {center.faxNumber && (
            <div className="flex items-center gap-1.5">
              <p>شماره فکس:</p>
              <p>{toPersianDigits(center.faxNumber)}</p>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <p>ایمیل:</p>
            <p>{center.email}</p>
          </div>
          {center.webSite && (
            <div className="flex items-center gap-1.5">
              <p>وبسایت رسمی مرکز:</p>
              <a
                href={center.webSite}
                className="hover:text-secondary hover:underline transition-colors duration-100"
              >
                {center.webSite}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
