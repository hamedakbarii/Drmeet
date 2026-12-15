import { Services } from "@/common/ui/services";
import React, { useEffect } from "react";
import ServiceDepartment from "./components/serviceDepartment";

interface Iprops {
  servicesAvailable: any;
  centerData: any;
}

const ServicesPage = ({ servicesAvailable, centerData }: Iprops) => {

    useEffect(() => {
    console.log('servicesAvailable',servicesAvailable);
    
  }, [servicesAvailable]);

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="w-full flex flex-col sm:flex-row sm:gap-5 mb-5">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            خدمات قابل ارائه
          </h2>
        </div>

        <div>
          <ServiceDepartment centerData={centerData} />
        </div>
      </div>

      <Services services={servicesAvailable?.map((s: any) => s.name) || []} />
    </section>
  );
};

export default ServicesPage;
