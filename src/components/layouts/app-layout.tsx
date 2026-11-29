import { useState } from "react";

import { AppHeader } from "@/components/layouts/app-header";
import { AppSidebar } from "@/components/layouts/app-sidebar";

export function AppLayout() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNavigation(page: string) {
    setActivePage(page);
    setMobileOpen(false);
  }

  return (
    <div className="min-h-screen bg-background">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
        />
      )}

      <AppSidebar
        activePage={activePage}
        mobileOpen={mobileOpen}
        onNavigate={handleNavigation}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-h-screen md:pl-20 lg:pl-64">
        <AppHeader
          title={activePage}
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <section className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {activePage}
            </h2>

            <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
              {activePage === "Dashboard"
                ? "Welcome to your personal learning workspace."
                : `The ${activePage} section will be implemented in a later milestone.`}
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}