// modules/dashboard/ui/view/centerBanksView.tsx
"use client";

import { CenterBanksProvider } from "../context/centerBank";
import { CenterBanksSection } from "../sections/centerBank/index";

export const CenterBanksView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <CenterBanksProvider>
        <CenterBanksSection />
      </CenterBanksProvider>
    </main>
  );
};