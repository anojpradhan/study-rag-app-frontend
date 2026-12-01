
import { LogOut, Menu, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAuth } from "@/context/AuthContext";

type AppHeaderProps = {
  title: string;
  onMenuClick: () => void;
};

export function AppHeader({
  title,
  onMenuClick,
}: AppHeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground md:hidden"
        >
          <Menu size={20} />
        </button>

        <h1 className="truncate text-base font-semibold tracking-tight sm:text-lg">
          {title}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <ThemeToggle />

        <div className="hidden h-8 w-px bg-border sm:block" />

        <details className="group relative">
          <summary
            aria-label="Open account menu"
            className="flex cursor-pointer list-none items-center gap-2 rounded-lg p-1.5 hover:bg-accent [&::-webkit-details-marker]:hidden"
          >
            <div className="flex size-8 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <UserRound size={17} />
            </div>

            <span className="hidden max-w-40 truncate text-sm font-medium sm:inline">
              {user?.email ?? "Account"}
            </span>
          </summary>

          <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-border bg-background p-2 shadow-lg">
            <div className="border-b border-border px-3 py-2">
              <p className="text-xs text-muted-foreground">
                Signed in as
              </p>

              <p className="mt-1 truncate text-sm font-medium">
                {user?.email}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-destructive/5"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </details>
      </div>
    </header>
  );
}
