
import type { ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";

import { ThemeProvider } from "@/context/ThemeContext";
import { queryClient } from "@/lib/query-client";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </ThemeProvider>
  );
}
