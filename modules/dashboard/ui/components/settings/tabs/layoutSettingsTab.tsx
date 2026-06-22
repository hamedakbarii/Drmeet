"use client";

import { Checkbox } from "@mui/material";
import { GetCenterHomePageSetting } from "../service";
import { useEffect, useState } from "react";

const LayoutSettingsTab = () => {
  const [data, setData] = useState<any>();

  try {
    // const res = GetCenterHomePageSetting({});
    // setData(res);
  } catch {
    (err: any) => {
      console.log(err);
    };
  }

  useEffect(() => {
    console.log("data", data);
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="text-sm font-medium text-blue-800 mb-2">
          تنظیمات نمایش
        </h3>
        <p className="text-sm text-gray-600">
          در این بخش می‌توانید نحوه نمایش اطلاعات را تنظیم کنید.
        </p>
      </div>

      {/* --- items ---  */}
      <div className="grid grid-cols-3">
        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">نمایش پزشکان</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">نمایش خدمات</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">
              نمایش درباره مرکز
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">نمایش مقالات</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">نمایش بیوگرافی</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">نمایش بخش ها</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">
              نمایش بیمه های پایه
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">
              نمایش بیمه های تکمیلی
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">
              نمایش گالری تصاویر{" "}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">
              نمایش سوالات متداول{" "}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">
              نمایش موقعیت مکانی
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">نمایش نظرات</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">
              نمایش شبکه های اجتماعی
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <Checkbox />
            <span className="text-sm text-gray-700 w-44">نمایش اسلایدر</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LayoutSettingsTab;
