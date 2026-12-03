import { BookOpen, Plus, RefreshCw } from "lucide-react";

import type { StudySpace } from "@/types/study-space";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { StudySpaceCard } from "@/components/study-spaces/study-space-card";

interface StudySpaceListProps {
  studySpaces: StudySpace[];
  isLoading: boolean;
  isError: boolean;
  onOpen: (studySpace: StudySpace) => void;
  onEdit: (studySpace: StudySpace) => void;
  onDelete: (studySpace: StudySpace) => void;
  onCreate: () => void;
  onRetry: () => void;
}

function StudySpaceCardSkeleton() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-start gap-3">
        <Skeleton className="size-10 shrink-0 rounded-lg" />

        <div className="flex-1 space-y-2 pt-1">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </div>

        <Skeleton className="size-8 rounded-lg" />
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-4/5" />
        </div>

        <div className="flex items-center justify-between border-t pt-3">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-7 w-14 rounded-lg" />
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyStudySpaces({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed bg-card px-5 py-12 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <BookOpen className="size-6" />
      </div>

      <h3 className="text-base font-semibold tracking-tight">
        No study spaces yet
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
        Create your first study space to organize documents and build a
        dedicated learning workspace.
      </p>

      <Button onClick={onCreate} className="mt-5">
        <Plus className="size-4" />
        Create study space
      </Button>
    </div>
  );
}

function StudySpacesError({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border border-destructive/20 bg-destructive/5 px-5 py-10 text-center"
    >
      <h3 className="text-base font-semibold">Couldn't load study spaces</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
        Something went wrong while retrieving your study spaces. Please try
        again.
      </p>

      <Button variant="outline" onClick={onRetry} className="mt-5">
        <RefreshCw className="size-4" />
        Try again
      </Button>
    </div>
  );
}

export function StudySpaceList({
  studySpaces,
  isLoading,
  isError,
  onOpen,
  onEdit,
  onDelete,
  onCreate,
  onRetry,
}: StudySpaceListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <StudySpaceCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return <StudySpacesError onRetry={onRetry} />;
  }

  if (studySpaces.length === 0) {
    return <EmptyStudySpaces onCreate={onCreate} />;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {studySpaces.map((studySpace) => (
        <StudySpaceCard
          key={studySpace.id}
          studySpace={studySpace}
          onOpen={onOpen}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
