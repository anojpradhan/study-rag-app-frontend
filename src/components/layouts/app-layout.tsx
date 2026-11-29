import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { AppHeader } from "@/components/layouts/app-header";
import { AppSidebar } from "@/components/layouts/app-sidebar";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/study-spaces": "Study Spaces",
  "/documents": "Documents",
  "/assistant": "AI Assistant",
  "/settings": "Settings",
};

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const activePage = pageTitles[location.pathname] ?? "Dashboard";

  function handleNavigation(path: string) {
    navigate(path);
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
          <Outlet />
        </main>
      </div>
    </div>
  );
}