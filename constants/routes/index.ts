import { getWorkPlace } from "@/app/_actions/getWorkPlace";

import { SidebarItemProps } from "@/common/ui/sidebar";

import { User } from "../enums";
import { ICONS } from "../icons";

interface IAuthorization {
  authRoutes: string[];
  publicRoutes: string[];
  generateDashboardRoutes(): Promise<SidebarItemProps[]>;
  generatePrivateRoutes(): Promise<string[]>;
}

class Authorization implements IAuthorization {
  private readonly _authRoutes: string[] = [
    "/login/*",
    "/register/*",
    "/forgotPassword",
  ];
  private readonly _publicRoutes: string[] = [
    "/",
    "/doctors/*",
    "/blogs/*",
    "/centers/*",
    "/receive-turn/*",
    "/centers-portfolios",
  ];

  public get authRoutes(): string[] {
    return [...this._authRoutes];
  }

  public get publicRoutes(): string[] {
    return [...this._publicRoutes];
  }

  public async generateDashboardRoutes() {
    const workPlace = await getWorkPlace();
    if (!workPlace) return [];

    const routes: SidebarItemProps[] = [];
    const { userType } = workPlace;

    switch (userType) {
      case User.Admin: {
        const adminRoutes = [
          {
            href: "/dashboard",
            label: "خانه",
            icon: ICONS.House,
          },
          {
            href: "/dashboard/centers",
            label: "مراکز",
            icon: ICONS.Hospital,
          },
          //  {
          //   href: "/dashboard/center-bank",
          //   label: "بانک مرکزی",
          //   icon: ICONS.Wallet,
          // },
          {
            href: "/dashboard/available-services",
            label: "خدمات",
            icon: ICONS.Services,
          },
          {
            href: "/dashboard/insurances",
            label: "بیمه",
            icon: ICONS.Insurance,
          },
          {
            href: "/dashboard/expertises",
            label: "تخصص",
            icon: ICONS.Expertise,
          },
          {
            href: "/dashboard/provinces",
            label: "استان",
            icon: ICONS.Province,
          },
          {
            href: "/dashboard/cities",
            label: "شهر",
            icon: ICONS.City,
          },
          {
            href: "/dashboard/center-types",
            label: "نوع مراکز",
            icon: ICONS.Type,
          },
          {
            href: "/dashboard/blogs",
            label: "??????",
            icon: ICONS.Blog,
          },
          {
            href: "/dashboard/license",
            label: "لایسنس",
            icon: ICONS.License,
          },
          {
            href: "/dashboard/blogs",
            label: "مقالات",
            icon: ICONS.Blog,
          },
          {
            href: "/dashboard/edit-profile",
            label: "پروفایل",
            icon: ICONS.User,
          },
          // TODO: Uncomment when it's done
          // {
          //   href: "/dashboard/customization",
          //   label: "شخصی سازی",
          //   icon: ICONS.Customization,
          // },
        ];
        routes.push(...adminRoutes);
        break;
      }
      case User.Doctor: {
        const doctorRoutes = [
          {
            href: "/dashboard",
            label: "خانه",
            icon: ICONS.House,
          },
          {
            href: "/dashboard/shifts",
            label: "شیفت‌های من",
            icon: ICONS.Shifts,
          },
          {
            href: "/dashboard/blogs",
            label: "مقالات من",
            icon: ICONS.Blog,
          },
          {
            href: "/dashboard/sliders",
            label: "بنر",
            icon: ICONS.Images,
          },
          {
            href: "/dashboard/edit-profile",
            label: "پروفایل",
            icon: ICONS.User,
          },
        ];
        routes.push(...doctorRoutes);
        break;
      }
      case User.Center: {
        const centerRoutes = [
          {
            href: "/dashboard",
            label: "خانه",
            icon: ICONS.House,
          },
          {
            href: "/dashboard/insurances",
            label: "بیمه",
            icon: ICONS.Insurance,
          },
          {
            href: "/dashboard/blogs",
            label: "مقالات",
            icon: ICONS.Blog,
          },
          {
            href: "/dashboard/center-doctors",
            label: "پزشکان",
            icon: ICONS.Doctor,
          },
          {
            href: "/dashboard/appointments",
            label: "نوبت‌ها",
            icon: ICONS.Timer,
          },
          {
            href: "/dashboard/available-services",
            label: "خدمات مرکز",
            icon: ICONS.Services,
          },
          {
            href: "/dashboard/center-departments",
            label: "بخش",
            icon: ICONS.Departments,
          },
          {
            href: "/dashboard/qa",
            label: "سوالات متداول",
            icon: ICONS.QuestionMark,
          },
          {
            href: "/dashboard/feedback",
            label: "نظرسنجی",
            icon: ICONS.Poll,
          },
          // TODO: Uncomment when it's done
          // {
          //   href: "/dashboard/customization",
          //   label: "شخصی سازی",
          //   icon: ICONS.Customization,
          // },
          {
            href: "/dashboard/sliders",
            label: "اسلایدر",
            icon: ICONS.Images,
          },
          {
            href: "/dashboard/edit-profile",
            label: "پروفایل",
            icon: ICONS.User,
          },
          {
            href: "/dashboard/portfolio",
            label: "نمونه کار",
            icon: ICONS.BarChart,
          },
        ];

        routes.push(...centerRoutes);
        break;
      }
      case User.Patient: {
        const patientRoutes = [
          {
            href: "/dashboard",
            label: "خانه",
            icon: ICONS.House,
          },
          {
            href: "/dashboard/reception-records",
            label: "سوابق مراجعه",
            icon: ICONS.History,
          },
          {
            href: "/dashboard/electronic-record",
            label: "پرونده الکترونیک",
            icon: ICONS.ElectronicRecord,
          },
          {
            href: "/dashboard/reserved-times",
            label: "رزروهای من",
            icon: ICONS.ClockCheck,
          },
          {
            href: "/dashboard/medical-files",
            label: "مدارک من",
            icon: ICONS.Hospital,
          },
          {
            href: "/dashboard/online-consultation",
            label: "مشاوره آنلاین",
            icon: ICONS.OnlineConsultation,
          },
          {
            href: "/dashboard/edit-profile",
            label: "پروفایل",
            icon: ICONS.User,
          },
        ];

        routes.push(...patientRoutes);
        break;
      }
    }

    return routes;
  }

  public async generatePrivateRoutes() {
    const workPlace = await getWorkPlace();
    if (!workPlace) return [];

    const privateRoutes: string[] = [];
    const { userType } = workPlace;

    switch (userType) {
      case User.Admin: {
        const adminRoutes = [
          "/dashboard",
          "/dashboard/available-services/*",
          "/dashboard/insurances/*",
          "/dashboard/expertises/*",
          "/dashboard/center-types/*",
          "/dashboard/provinces/*",
          "/dashboard/cities/*",
          "/dashboard/customization/*",
          "/dashboard/centers/*",
          "/dashboard/license/*",
          "/dashboard/blogs/*",
          "/dashboard/edit-profile/*",
        ];
        privateRoutes.push(...adminRoutes);
        break;
      }
      case User.Center: {
        const centerRoutes = [
          "/dashboard",
          "/dashboard/insurances/*",
          "/dashboard/blogs/*",
          "/dashboard/appointments/*",
          "/dashboard/center-doctors/*",
          "/dashboard/available-services/*",
          "/dashboard/center-departments/*",
          "/dashboard/edit-profile/*",
          "/dashboard/customization/*",
          "/dashboard/sliders/*",
          "/dashboard/qa/*",
          "/dashboard/feedback/*",
          "/dashboard/portfolio/*",
        ];

        privateRoutes.push(...centerRoutes);
        break;
      }
      case User.Patient: {
        const patientRoutes = [
          "/dashboard",
          "/dashboard/edit-profile/*",
          "/dashboard/medical-files/*",
          "/dashboard/reception-records/*",
          "/dashboard/reserved-times/*",
          "/dashboard/electronic-record/*",
          "/dashboard/online-consultation/*",
        ];
        privateRoutes.push(...patientRoutes);
        break;
      }
      case User.Doctor: {
        const doctorRoutes = [
          "/dashboard",
          "/dashboard/shifts/*",
          "/dashboard/edit-profile/*",
          "/dashboard/blogs/*",
          "/dashboard/sliders/*",
        ];
        privateRoutes.push(...doctorRoutes);
        break;
      }
    }

    return privateRoutes;
  }
}

export default Authorization;
