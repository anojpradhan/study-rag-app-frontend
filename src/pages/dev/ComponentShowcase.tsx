import {
  BookOpen,
  Check,
  ChevronDown,
  Moon,
  Plus,
  Sparkles,
  Sun,
} from "lucide-react";

import { useTheme } from "@/context/ThemeContext";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {children}
    </section>
  );
}

export default function ComponentShowcase() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <TooltipProvider>
      <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
        <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
          {/* Header */}
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <BookOpen size={23} />
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-tight">Study RAG</h1>
                <p className="text-sm text-muted-foreground">
                  Component showcase
                </p>
              </div>
            </div>

            <Badge variant="outline">Phase 1.5 · Development</Badge>
          </header>

          {/* Introduction */}
          <section className="space-y-3">
            <p className="text-sm font-semibold tracking-wider text-primary">
              DESIGN SYSTEM
            </p>

            <h2 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Consistent components for a better learning experience.
            </h2>

            <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              A responsive preview of the reusable UI components powering the
              Study RAG application.
            </p>
          </section>

          <Separator />

          {/* Theme */}
          <Section
            title="Appearance"
            description="Test theme preferences and persistence."
          >
            <Card>
              <CardContent className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">Theme preference</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Preference: {theme} · Active: {resolvedTheme}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant={theme === "light" ? "default" : "outline"}
                    onClick={() => setTheme("light")}
                  >
                    <Sun />
                    Light
                  </Button>

                  <Button
                    size="sm"
                    variant={theme === "dark" ? "default" : "outline"}
                    onClick={() => setTheme("dark")}
                  >
                    <Moon />
                    Dark
                  </Button>

                  <Button
                    size="sm"
                    variant={theme === "system" ? "default" : "outline"}
                    onClick={() => setTheme("system")}
                  >
                    <Sparkles />
                    System
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Section>

          {/* Buttons */}
          <Section
            title="Buttons"
            description="Available button variants and sizes."
          >
            <Card>
              <CardContent className="flex flex-wrap gap-3 pt-4">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link">Link</Button>
              </CardContent>

              <Separator />

              <CardContent className="flex flex-wrap items-center gap-3">
                <Button size="xs">Extra small</Button>
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon" aria-label="Add">
                  <Plus />
                </Button>
              </CardContent>

              <Separator />

              <CardContent className="flex flex-wrap gap-3">
                <Button disabled>Disabled</Button>
                <Button>
                  <Check />
                  Completed
                </Button>
              </CardContent>
            </Card>
          </Section>

          {/* Cards */}
          <Section
            title="Cards"
            description="Reusable containers for dashboards and study spaces."
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>AI Study Assistant</CardTitle>
                  <CardDescription>
                    Learn from your uploaded materials.
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Sparkles size={22} />
                  </div>
                </CardContent>

                <CardFooter>
                  <Button size="sm" className="w-full">
                    Open assistant
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Study Spaces</CardTitle>
                  <CardDescription>
                    Organize your learning materials.
                  </CardDescription>

                  <CardAction>
                    <Badge variant="secondary">3 spaces</Badge>
                  </CardAction>
                </CardHeader>

                <CardContent>
                  <p className="text-3xl font-bold tabular-nums">03</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Active study spaces
                  </p>
                </CardContent>
              </Card>

              <Card size="sm">
                <CardHeader>
                  <CardTitle>Compact card</CardTitle>
                  <CardDescription>A smaller card variant.</CardDescription>
                </CardHeader>

                <CardContent>
                  <Badge variant="outline">Compact</Badge>
                </CardContent>
              </Card>
            </div>
          </Section>

          {/* Badges */}
          <Section
            title="Badges"
            description="Status indicators and category labels."
          >
            <Card>
              <CardContent className="flex flex-wrap items-center gap-3 pt-4">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Error</Badge>
                <Badge variant="ghost">Ghost</Badge>
                <Badge variant="link">Link</Badge>
              </CardContent>
            </Card>
          </Section>

          {/* Form controls */}
          <Section
            title="Form controls"
            description="Input and textarea components for future forms."
          >
            <Card>
              <CardContent className="grid grid-cols-1 gap-5 pt-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="space-name" className="text-sm font-medium">
                    Study space name
                  </label>

                  <Input id="space-name" placeholder="e.g. Machine Learning" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="space-email" className="text-sm font-medium">
                    Email address
                  </label>

                  <Input
                    id="space-email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label
                    htmlFor="space-description"
                    className="text-sm font-medium"
                  >
                    Description
                  </label>

                  <Textarea
                    id="space-description"
                    placeholder="Describe what you want to learn..."
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="disabled-input"
                    className="text-sm font-medium"
                  >
                    Disabled input
                  </label>

                  <Input
                    id="disabled-input"
                    disabled
                    value="This field is disabled"
                    readOnly
                  />
                </div>
              </CardContent>
            </Card>
          </Section>

          {/* Avatars */}
          <Section
            title="Avatars"
            description="Profile representations and grouped avatars."
          >
            <Card>
              <CardContent className="flex flex-wrap items-center gap-6 pt-4">
                <Avatar size="sm">
                  <AvatarFallback>AS</AvatarFallback>
                </Avatar>

                <Avatar>
                  <AvatarFallback>AR</AvatarFallback>
                </Avatar>

                <Avatar size="lg">
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>

                <AvatarGroup>
                  <Avatar>
                    <AvatarFallback>AS</AvatarFallback>
                  </Avatar>

                  <Avatar>
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>

                  <Avatar>
                    <AvatarFallback>MK</AvatarFallback>
                  </Avatar>

                  <AvatarGroupCount>+4</AvatarGroupCount>
                </AvatarGroup>
              </CardContent>
            </Card>
          </Section>

          {/* Dropdown and tooltip */}
          <Section
            title="Interactive components"
            description="Dropdown menus and accessible tooltips."
          >
            <Card>
              <CardContent className="flex flex-wrap items-center gap-4 pt-4">
                <DropdownMenu>
                  <DropdownMenuTrigger className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm font-medium hover:bg-accent">
                    Actions
                    <ChevronDown size={16} />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="start">
                    <DropdownMenuLabel>Study space actions</DropdownMenuLabel>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem>Open study space</DropdownMenuItem>

                    <DropdownMenuItem>Rename</DropdownMenuItem>

                    <DropdownMenuItem>Duplicate</DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem variant="destructive">
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Tooltip>
                  <TooltipTrigger className="inline-flex h-9 items-center rounded-lg border border-border px-3 text-sm hover:bg-accent">
                    Hover or focus me
                  </TooltipTrigger>

                  <TooltipContent>This is a helpful tooltip.</TooltipContent>
                </Tooltip>
              </CardContent>
            </Card>
          </Section>

          {/* Skeleton */}
          <Section
            title="Loading states"
            description="Skeleton placeholders for asynchronous content."
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                <CardContent className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-11 rounded-full" />

                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3 w-1/2" />
                      <Skeleton className="h-3 w-1/3" />
                    </div>
                  </div>

                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-3 w-3/4" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-3 pt-4">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-5/6" />
                  <Skeleton className="h-10 w-32" />
                </CardContent>
              </Card>
            </div>
          </Section>

          {/* Footer */}
          <Separator />

          <footer className="flex flex-col gap-2 pb-4 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
            <p>Study RAG · Design system showcase</p>
            <p>Built with React, Tailwind CSS and Base UI</p>
          </footer>
        </div>
      </main>
    </TooltipProvider>
  );
}
