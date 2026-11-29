
import { CheckCircle2, BookOpen, Sparkles } from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useTheme } from "@/context/ThemeContext";

function App() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <main className="min-h-screen bg-background p-6 text-foreground sm:p-10">
      <div className="mx-auto max-w-5xl space-y-10">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <BookOpen size={23} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Study RAG
              </h1>
              <p className="text-sm text-muted-foreground">
                Your personal learning space
              </p>
            </div>
          </div>

          <ThemeToggle />
        </header>

        <section className="space-y-3">
          <p className="text-sm font-medium text-primary">
            FRONTEND FOUNDATION
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Learn smarter with your own study assistant.
          </h2>

          <p className="max-w-2xl text-muted-foreground">
            Organize your documents, create study spaces, and
            learn through an AI assistant grounded in your
            learning materials.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Sparkles size={21} />
            </div>

            <h3 className="font-semibold">AI Study Assistant</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Ask questions and get answers based on your
              uploaded study materials.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-success/10 text-success">
              <CheckCircle2 size={21} />
            </div>

            <h3 className="font-semibold">Organized Learning</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Keep your documents and conversations organized
              inside dedicated Study Spaces.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6">
          <h3 className="font-semibold">Theme configuration</h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Current preference: {theme} · Active appearance: {resolvedTheme}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {(["light", "dark", "system"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setTheme(option)}
                className={`rounded-lg border px-4 py-2 text-sm capitalize transition-colors ${
                  theme === option
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-secondary text-secondary-foreground hover:bg-accent"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </section>

        <p className="text-center text-xs text-muted-foreground">
          Study RAG · Building your personal learning environment
        </p>
      </div>
    </main>
  );
}

export default App;
