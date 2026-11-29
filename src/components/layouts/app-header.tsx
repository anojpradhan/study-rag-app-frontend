import { Menu, UserRound } from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";

type AppHeaderProps = {
  title: string;
  onMenuClick: () => void;
};

export function AppHeader({
  title,
  onMenuClick,
}: AppHeaderProps) {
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

        <button
          type="button"
          aria-label="User account"
          className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-accent"
        >
          <div className="flex size-8 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
            <UserRound size={17} />
          </div>

          <span className="hidden text-sm font-medium sm:inline">
            Account
          </span>
        </button>
      </div>
    </header>
  );
}