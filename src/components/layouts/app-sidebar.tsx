import {
  Bot,
  Files,
  LayoutDashboard,
  Layers3,
  Settings,
  X,
} from "lucide-react";

import { BrandLogo } from "@/components/shared/brand-logo";

type AppSidebarProps = {
  activePage: string;
  mobileOpen: boolean;
  onNavigate: (path: string) => void;
  onClose: () => void;
};

const navigationItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Study Spaces",
    path: "/study-spaces",
    icon: Layers3,
  },
  {
    label: "Documents",
    path: "/documents",
    icon: Files,
  },
  {
    label: "AI Assistant",
    path: "/assistant",
    icon: Bot,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export function AppSidebar({
  activePage,
  mobileOpen,
  onNavigate,
  onClose,
}: AppSidebarProps) {
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50
        flex w-64 flex-col
        border-r border-sidebar-border
        bg-sidebar text-sidebar-foreground
        transition-transform duration-200
        md:w-20 md:translate-x-0
        lg:w-64
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      aria-label="Main navigation"
    >
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-sidebar-border px-5 md:justify-center md:px-0 lg:justify-between lg:px-5">
        <div className="flex items-center gap-3">
          <BrandLogo />

          <span className="text-base font-semibold tracking-tight md:hidden lg:inline">
            HoiStudy
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="rounded-lg p-2 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground md:hidden"
        >
          <X size={18} />
        </button>
      </div>

      {/* navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        <p className="mb-3 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground md:hidden lg:block">
          Workspace
        </p>

        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.label;

          return (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate(item.path)}
              title={item.label}
              aria-current={isActive ? "page" : undefined}
              className={`
                flex w-full items-center gap-3 rounded-lg px-3 py-2.5
                text-sm font-medium
                md:justify-center md:px-0
                lg:justify-start lg:px-3
                ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }
              `}
            >
              <Icon size={18} strokeWidth={1.8} />

              <span className="md:hidden lg:inline">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* sidebar footer */}
      <div className="border-t border-sidebar-border p-4">
        <p className="text-xs text-muted-foreground md:hidden lg:block">
          Your personal learning space
        </p>
      </div>
    </aside>
  );
}