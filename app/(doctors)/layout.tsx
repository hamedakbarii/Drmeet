import { Metadata } from "next";
import Link from "next/link";

interface DoctorsLayoutProps {
  children: React.ReactNode;
}

// TODO: Add proper description
export const metadata: Metadata = {
  title: "دکتر میت - پزشکان",
  description: "currently developing",
};

const DoctorsLayout = ({ children }: DoctorsLayoutProps) => {
  return (
    <main className="space-y-1 p-2 pb-0">
      <nav className="flex flex-1 items-center justify-end gap-1 px-5">
        <Link
          href="/login"
          className="w-full md:w-auto text-center px-5 py-1 text-primary hover:text-primary/80 border hover:bg-gray-100/80 border-primary hover:border-primary/80 rounded-lg transition-colors ease-out duration-300"
        >
          ورود
        </Link>
        <Link
          href="/"
          className="w-full md:w-auto text-center px-5 py-1 bg-primary hover:bg-primary/80 text-gray-50 hover:text-gray-50/80 border border-primary hover:border-primary/80 rounded-lg transition-colors ease-out duration-300"
        >
          بازگشت
        </Link>
      </nav>
      {children}
    </main>
  );
};

export default DoctorsLayout;
