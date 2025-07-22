"use client";

import {
  createContext,
  ForwardRefExoticComponent,
  RefAttributes,
  useContext,
  useState,
} from "react";
import Image from "next/image";
import {
  ChevronFirst,
  ChevronLast,
  LucideProps,
  MoreHorizontal,
} from "lucide-react";

import { cn } from "@/lib/cn";
import { ButtonUI } from "./buttonUI";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import Link from "next/link";

interface SidebarProps {
  className?: string;
  children: React.ReactNode;
}

interface ICtxValues {
  isCollapsed: boolean;
}

export interface SidebarItemProps {
  href?: string;
  icon?: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  label: string;
  active?: boolean;
  alert?: boolean;
  children?: SidebarItemProps[];
}

const SidebarContext = createContext<ICtxValues | null>(null);

export const Sidebar = ({ className, children }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const values: ICtxValues = {
    isCollapsed,
  };
  return (
    <aside className="h-screen hidden lg:block">
      <nav
        className={cn(
          "!h-full !flex !flex-col bg-white border-l border-l-gray-300 shadow-sm",
          className
        )}
      >
        <div className="relative p-4 pb-2 flex justify-between items-center">
          <Image
            priority
            src="/images/logo.png"
            className="overflow-hidden transition-all mx-auto"
            width={isCollapsed ? 0 : 64}
            height={isCollapsed ? 0 : 40}
            alt="logo"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          />
          <ButtonUI
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="!shadow-none !min-w-fit !pr-1.5 !rounded-lg !bg-gray-50 !text-gray-500 hover:!text-gray-700 hover:!bg-gray-100 !transition-colors !duration-300 "
          >
            {isCollapsed ? <ChevronLast /> : <ChevronFirst />}
          </ButtonUI>
        </div>

        <SidebarContext.Provider value={values}>
          <ul className="flex-1 px-3">{children}</ul>
        </SidebarContext.Provider>

        <div className="border-t border-t-gray-300 flex p-3">
          <Image
            src="/images/doctorAvatar/men.png"
            alt="userAvatar"
            width={40}
            height={40}
            className="w-10 h-10 rounded-md"
          />
          <div
            className={cn(
              "flex justify-between items-center overflow-hidden transition-all",
              isCollapsed ? "w-0" : "w-52 mr-3"
            )}
          >
            <div className="leading-4">
              <h4 className="font-semibold">DrMeet</h4>
              <span className="text-xs text-gray-600">example@gmail.com</span>
            </div>
            <MoreHorizontal size={20} />
          </div>
        </div>
      </nav>
    </aside>
  );
};
export const SidebarItem = ({
  href,
  icon: Icon,
  label,
  active,
  alert,
  children,
}: SidebarItemProps) => {
  const { isCollapsed } = useContext(SidebarContext)!;

  return children ? (
    <Accordion>
      <AccordionSummary
        className={`
          !relative !flex !items-center !p-3 !my-1
          !font-semibold !rounded-md !cursor-pointer
          !transition-colors !group
          ${
            active
              ? "!bg-gradient-to-tr !from-blue-200 !to-blue-100 !text-blue-800"
              : "hover:!bg-blue-50 !text-gray-600"
          }
    `}
      >
        {label}
      </AccordionSummary>

      <AccordionDetails>
        {children.map((s) => (
          <SidebarItem {...s} />
        ))}
      </AccordionDetails>
    </Accordion>
  ) : (
    <Link href={href ?? ""}>
      <li
        className={`
        relative flex items-center p-3 my-1
        font-semibold rounded-md cursor-pointer
        transition-colors group
        ${
          active
            ? "bg-gray-200 text-gray-700"
            : "hover:bg-gray-100/70 text-gray-600"
        }
    `}
      >
        {Icon ? <Icon size={20} /> : null}
        <span
          className={`
          overflow-hidden transition-all ${
            isCollapsed ? "w-0 h-0" : "w-52 h-fit mr-3"
          }
          `}
        >
          {label}
        </span>
        {alert && (
          <div
            className={`absolute left-2 w-2 h-2 rounded-md bg-blue-400 ${
              isCollapsed && "top-2"
            }`}
          />
        )}
        {isCollapsed && (
          <p
            className={`
            absolute right-full rounded-md px-2 py-1 mr-6 z-10
            bg-blue-100 text-blue-500 text-sm
            invisible opacity-20 -translate-x-3 transition-all
            group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
            whitespace-nowrap
            `}
          >
            {label}
          </p>
        )}
      </li>
    </Link>
  );
};
