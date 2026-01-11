import { getWorkPlace } from "@/app/_actions/getWorkPlace";

import { SidebarItemProps } from "@/common/ui/sidebar";

import { CenterOwnershipTypes } from "../enums/centerOwnershipTypes";
import { User } from "../enums/user";
import { ICONS } from "../icons";

interface IAuthorization {
  authRoutes: string[];
  publicRoutes: string[];
  generateDashBoardRoutes(): Promise<SidebarItemProps[]>;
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
  ];

  
  public get authRoutes(): string[] {
    return [...this._authRoutes];
  }

  public get publicRoutes(): string[] {
    return [...this._publicRoutes];
  }

  public async generateDashBoardRoutes() {
    const workPlace = await getWorkPlace();
    if (!workPlace) return [];

    const routes: SidebarItemProps[] = [];
    const { userType, centerType } = workPlace;

    switch (userType) {
      case User.Admin: {
        const adminRoutes = [
          {
            href: "/dashboard",
            label: "خانه",
            icon: ICONS.House,
          },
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
            href: "/dashboard/doctor-tariff",
            label: "تعرفه پزشک",
            icon: ICONS.Coins,
          },
          {
            href: "/dashboard/available-services",
            label: "خدمات",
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
          // TODO: Uncomment when it's done
          // {
          //   href: "/dashboard/customization",
          //   label: "شخصی سازی",
          //   icon: ICONS.Customization,
          // },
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

        if (centerType === CenterOwnershipTypes.PrivateOffice)
          centerRoutes.splice(centerRoutes.length - 3, 0, {
            href: "/dashboard/consultations",
            label: "مشاوره",
            icon: ICONS.Consultation,
          });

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
    const { userType, centerType } = workPlace;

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
          "/receive-turn/*",
        ];
        privateRoutes.push(...adminRoutes);
        break;
      }
      case User.Center: {
        const centerRoutes = [
          "/dashboard",
          "/dashboard/insurances/*",
          "/dashboard/blogs/*",
          "/dashboard/center-doctors/*",
          "/dashboard/doctor-tariff/*",
          "/dashboard/available-services/*",
          "/dashboard/center-departments/*",
          "/dashboard/edit-profile/*",
          "/dashboard/customization/*",
          "/dashboard/sliders/*",
          "/receive-turn/*",
          "/dashboard/qa/*",
        ];

        if (centerType === CenterOwnershipTypes.PrivateOffice)
          centerRoutes.push("/dashboard/consultations/*");

        privateRoutes.push(...centerRoutes);
        break;
      }
      case User.Patient: {
        const patientRoutes = [
          "/dashboard",
          "/dashboard/consultations/*",
          "/dashboard/edit-profile/*",
          "/dashboard/medical-files/*",
          "/dashboard/reception-records/*",
          "/dashboard/reserved-times/*",
          "/dashboard/electronic-record/*",
          "/receive-turn/*",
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
          "/receive-turn/*",
        ];
        privateRoutes.push(...doctorRoutes);
        break;
      }
    }

    return privateRoutes;
  }
}

export default Authorization;
