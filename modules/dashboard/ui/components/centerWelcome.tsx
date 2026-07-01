export default function CenterWelcome() {
  // آمارهای نمونه
  const stats = [
    {
      label: "نوبت‌های امروز",
      value: 24,
      change: "+3 نسبت به دیروز",
      color: "text-blue-600",
    },
    {
      label: "پزشکان آنلاین",
      value: 8,
      change: "از ۱۲ پزشک",
      color: "text-green-600",
    },
    {
      label: "بیماران جدید (هفته)",
      value: 156,
      change: "+۱۲٪",
      color: "text-purple-600",
    },
    {
      label: "رضایت بیماران",
      value: "۴.۸",
      change: "از ۵",
      color: "text-amber-600",
    },
  ];

  // نوبت‌های امروز
  const todayAppointments = [
    {
      time: "۰۹:۰۰",
      doctor: "دکتر رضایی",
      department: "قلب و عروق",
      patient: "علی محمدی",
      status: "در انتظار",
    },
    {
      time: "۱۰:۳۰",
      doctor: "دکتر کریمی",
      department: "داخلی",
      patient: "سارا احمدی",
      status: "در حال ویزیت",
    },
    {
      time: "۱۱:۰۰",
      doctor: "دکتر نوروزی",
      department: "اطفال",
      patient: "مهدی رضایی",
      status: "انجام شد",
    },
    {
      time: "۱۳:۱۵",
      doctor: "دکتر صادقی",
      department: "ارتوپدی",
      patient: "نرگس حسینی",
      status: "در انتظار",
    },
    {
      time: "۱۵:۰۰",
      doctor: "دکتر فرهادی",
      department: "پوست و مو",
      patient: "امیر کاظمی",
      status: "لغو شده",
    },
  ];

  // آخرین فعالیت‌ها
  const recentActivities = [
    {
      action: "نوبت جدید",
      description: "دکتر رضایی - علی محمدی",
      time: "۱۰ دقیقه پیش",
      icon: "📅",
    },
    {
      action: "نظر ثبت شد",
      description: "امتیاز ۵ ستاره برای دکتر کریمی",
      time: "۲۵ دقیقه پیش",
      icon: "⭐",
    },
    {
      action: "ویرایش بیمه",
      description: "بیمه تأمین اجتماعی به‌روز شد",
      time: "۱ ساعت پیش",
      icon: "📋",
    },
    {
      action: "بیمار جدید",
      description: "نرگس حسینی ثبت‌نام کرد",
      time: "۳ ساعت پیش",
      icon: "👤",
    },
  ];

  return (
    <div
      className="min-h-screen p-6"
      dir="rtl"
    >
      <div className="max-w-8xl mx-auto">
        {/* هدر خوش‌آمدگویی */}
        <div className="mb-8">
          <div className="bg-gradient-to-l from-sky-700 to-sky-800 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  خوش آمدید به پنل مرکز
                </h1>
                <p className="text-teal-100 text-lg">
                  کلینیک جامع تسکین | امروز:{" "}
                  {new Date().toLocaleDateString("fa-IR")}
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur rounded-xl p-3 text-center">
                <div className="text-2xl font-bold">-</div>
                <div className="text-sm">پزشک آنلاین</div>
              </div>
            </div>
            {/* پیام روزانه */}
            <div className="mt-4 pt-4 border-t border-teal-600 text-teal-100 text-sm">
              امروز: - نوبت پیش‌بینی شده | بخش قلب و عروق شلوغ‌ترین بخش است
            </div>
          </div>
        </div>

        {/* کارت‌های آماری */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-gray-500 text-sm mb-2">{stat.label}</div>
              <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                {/* {stat.value} */}-
              </div>
              <div className="text-xs text-gray-400">{stat.change}</div>
            </div>
          ))}
        </div>

        {/* دو بخش اصلی: نوبت‌ها و فعالیت‌ها */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* لیست نوبت‌های امروز (بخش اصلی) */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">
                  📋 نوبت‌های امروز
                </h2>
                <button className="text-teal-600 text-sm hover:text-teal-700 transition-colors">
                  مشاهده همه ←
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr className="text-right text-sm text-gray-600">
                    <th className="px-6 py-3">ساعت</th>
                    <th className="px-6 py-3">پزشک</th>
                    <th className="px-6 py-3">بخش</th>
                    <th className="px-6 py-3">بیمار</th>
                    <th className="px-6 py-3">وضعیت</th>
                  </tr>
                </thead>
                {/* <tbody>
                  {todayAppointments.map((apt, index) => (
                    <tr
                      key={index}
                      className="border-b hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-3 text-sm font-medium">
                        {apt.time}
                      </td>
                      <td className="px-6 py-3 text-sm">{apt.doctor}</td>
                      <td className="px-6 py-3 text-sm text-gray-600">
                        {apt.department}
                      </td>
                      <td className="px-6 py-3 text-sm">{apt.patient}</td>
                      <td className="px-6 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium
                          ${apt.status === "در انتظار" && "bg-yellow-100 text-yellow-800"}
                          ${apt.status === "در حال ویزیت" && "bg-blue-100 text-blue-800"}
                          ${apt.status === "انجام شد" && "bg-green-100 text-green-800"}
                          ${apt.status === "لغو شده" && "bg-red-100 text-red-800"}
                        `}
                        >
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody> */}
              </table>
            </div>
            {/* دکمه اقدام سریع */}
            <div className="p-4 bg-gray-50 border-t">
              <button className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition-colors font-medium">
                + ثبت نوبت جدید
              </button>
            </div>
          </div>

          {/* بخش وضعیت مرکز و آخرین فعالیت‌ها */}
          <div className="space-y-6">
            {/* وضعیت لحظه‌ای مرکز */}
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-5 border border-teal-100">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                🏥 <span>وضعیت لحظه‌ای مرکز</span>
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">صندلی انتظار:</span>
                  {/* <span className="font-bold text-amber-600">۱۲ نفر</span> */}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">میانگین انتظار:</span>
                  {/* <span className="font-bold text-blue-600">۱۸ دقیقه</span> */}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">شیفت فعلی:</span>
                  {/* <span className="font-bold text-green-600">صبح (تا ۱۴)</span> */}
                </div>
                <div className="mt-3 pt-3 border-t border-teal-200 text-xs text-teal-700">
                  ⚠️ بخش اورژانس: - بیمار جدید
                </div>
              </div>
            </div>

            {/* آخرین فعالیت‌ها */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                🔔 <span>آخرین فعالیت‌ها</span>
              </h3>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 pb-3 border-b last:border-0"
                  >
                    <div className="text-2xl">{activity.icon}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-medium text-sm text-gray-800">
                            {activity.action}
                          </span>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {/* {activity.description} */}-
                          </p>
                        </div>
                        <span className="text-xs text-gray-400 whitespace-nowrap mr-2">
                          {/* {activity.time} */} -
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* لینک سریع به بخش نظرسنجی */}
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-amber-800">
                    📊 نظرسنجی امروز
                  </p>
                  <p className="text-xs text-amber-600 mt-1">
                    - رضایت کامل از خدمات
                  </p>
                </div>
                <button className="bg-amber-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-amber-600 transition-colors">
                  شرکت
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* فوتر */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-400">
          کلینیک جامع تسکین | پنل مدیریت مرکزی | آخرین بروزرسانی: امروز
        </div>
      </div>
    </div>
  );
}
