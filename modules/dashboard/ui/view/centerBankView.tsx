// modules/dashboard/ui/view/centerBanksView.tsx
"use client";

import { CenterBanksProvider } from "../context/centerBank";
import { CenterBanksSection } from "../sections/centerBank/index";

export const CenterBanksView = () => {
  return (
    <main className="h-5/6">
      <CenterBanksProvider>
        <CenterBanksSection />
      </CenterBanksProvider>
    </main>
  );
};