import { ActiveCard } from "@/modules/dashboard/ui/sections/profileSection/context/interface";
import { ICONS } from "./icons";

const diff = [
  50, 70, 80, 85, 85, 86, 88, 89, 92, 96, 92, 92, 96, 98, 99, 111, 118, 120,
  128, 130, 138, 144, 148, 156, 158, 168, 178, 185,
]
  .sort((a, b) => b - a)
  .reduce((acc, current) => current - acc, 0);

const healthReportCards = [
  {
    id: 1,
    name: "glucoseHistory" as ActiveCard,
    title: "تاریخچه قند خون",
    current: 90,
    difference: diff,
    icon: ICONS.HeartPulse,
  },
  {
    id: 2,
    name: "bloodPressure" as ActiveCard,
    title: "تاریخچه فشار خون",
    current: 10,
    difference: -diff,
    icon: ICONS.Drop,
  },
];

export { healthReportCards };
