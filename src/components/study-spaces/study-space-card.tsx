import { BookOpen, CalendarDays, MoreHorizontal } from "lucide-react";

import type { StudySpace } from "@/types/study-space";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface StudySpaceCardProps {
  studySpace: StudySpace;
  onOpen: (studySpace: StudySpace) => void;
  onEdit: (studySpace: StudySpace) => void;
  onDelete: (studySpace: StudySpace) => void;
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function StudySpaceCard({
  studySpace,
  onOpen,
  onEdit,
  onDelete,
}: StudySpaceCardProps) {
  return (
    <Card className="group h-full transition-colors hover:border-primary/30">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpen(studySpace)}
          className="flex min-w-0 flex-1 items-start gap-3 text-left outline-none focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BookOpen className="size-5" />
          </span>

          <span className="min-w-0 space-y-1">
            <span className="block truncate text-sm font-semibold tracking-tight">
              {studySpace.name}
            </span>

            <span className="block text-xs text-muted-foreground">
              Study space
            </span>
          </span>
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Actions for ${studySpace.name}`}
                className="size-8 shrink-0 text-muted-foreground"
              >
                <MoreHorizontal className="size-4" />
              </Button>
            }
          />

          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={() => onEdit(studySpace)}>
              Edit
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => onDelete(studySpace)}
              className="text-destructive focus:text-destructive"
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-5">
        <p className="line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">
          {studySpace.description || "No description added yet."}
        </p>

        <div className="flex items-center justify-between gap-3 border-t pt-3">
          <span className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarDays className="size-3.5 shrink-0" />
            <span className="truncate">
              Created {formatDate(studySpace.created_at)}
            </span>
          </span>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onOpen(studySpace)}
            className="shrink-0 text-primary hover:text-primary"
          >
            Open
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
