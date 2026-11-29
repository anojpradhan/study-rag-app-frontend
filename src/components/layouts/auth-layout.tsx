import { Outlet } from "react-router-dom";

import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function AuthLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5 sm:px-8">
        <a href="/login" className="flex items-center gap-3">
          <BrandLogo className="size-9" />

          <span className="text-base font-semibold tracking-tight">
            HoiStudy
          </span>
        </a>

        <ThemeToggle />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-t border-border px-4 py-5 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} HoiStudy. Your personal learning space.
        </p>
      </footer>
    </div>
  );
}
