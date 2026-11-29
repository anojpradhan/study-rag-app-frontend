import {
  BookOpen,
  Bot,
  Files,
  LayoutDashboard,
  Layers3,
  Settings,
  X,
} from "lucide-react";

type AppSidebarProps = {
  activePage: string;
  mobileOpen: boolean;
  onNavigate: (page: string) => void;
  onClose: () => void;
};

const navigationItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Study Spaces",
    icon: Layers3,
  },
  {
    label: "Documents",
    icon: Files,
  },
  {
    label: "AI Assistant",
    icon: Bot,
  },
  {
    label: "Settings",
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
        md:translate-x-0 md:w-20
        lg:w-64
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      aria-label="Main navigation"
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-sidebar-border px-5 md:justify-center md:px-0 lg:justify-between lg:px-5">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <BookOpen size={19} />
          </div>

          <span className="text-base font-semibold tracking-tight md:hidden lg:inline">
            Study RAG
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

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        <p className="mb-3 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground md:hidden lg:block">
          Workspace
        </p>

        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.label;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.label)}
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

      <div className="border-t border-sidebar-border p-4">
        <p className="text-xs text-muted-foreground md:hidden lg:block">
          Personal learning workspace
        </p>
      </div>
    </aside>
  );
}