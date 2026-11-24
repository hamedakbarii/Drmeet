import React from "react";

const Biography = ({ center }: { center: any }) => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="space-y-2 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            بیوگرافی
          </h2>
        </div>
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100">
          <p className="text-slate-600 leading-relaxed text-base md:text-lg text-justify">
            {center.bio || "توضیحاتی برای این مرکز ثبت نشده است."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Biography;
