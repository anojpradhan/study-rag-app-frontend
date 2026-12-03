import { useState } from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useStudySpaces } from "@/hooks/use-study-spaces";
import type { StudySpace } from "@/types/study-space";

import { Button } from "@/components/ui/button";
import { StudySpaceList } from "@/components/study-spaces/study-space-list";
import { StudySpaceFormDialog } from "@/components/study-spaces/study-space-form-dialog";
import { DeleteStudySpaceDialog } from "@/components/study-spaces/delete-study-space-dialog";

export function StudySpacesPage() {
  const navigate = useNavigate();

  const {
    data: studySpaces = [],
    isLoading,
    isError,
    refetch,
  } = useStudySpaces();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [selectedStudySpace, setSelectedStudySpace] =
    useState<StudySpace | null>(null);

  function handleCreate() {
    setSelectedStudySpace(null);
    setIsFormOpen(true);
  }

  function handleEdit(studySpace: StudySpace) {
    setSelectedStudySpace(studySpace);
    setIsFormOpen(true);
  }

  function handleDelete(studySpace: StudySpace) {
    setSelectedStudySpace(studySpace);
    setIsDeleteOpen(true);
  }

  function handleOpen(studySpace: StudySpace) {
    navigate(`/study-spaces/${studySpace.id}`);
  }

  return (
    <section className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Study Spaces
          </h1>

          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Organize your learning materials into dedicated study workspaces.
          </p>
        </div>

        <Button onClick={handleCreate} className="w-full shrink-0 sm:w-auto">
          <Plus className="size-4" />
          New study space
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold">Your workspaces</h2>

          {!isLoading && !isError && (
            <p className="text-xs text-muted-foreground">
              {studySpaces.length}{" "}
              {studySpaces.length === 1 ? "study space" : "study spaces"}
            </p>
          )}
        </div>
      </div>

      <StudySpaceList
        studySpaces={studySpaces}
        isLoading={isLoading}
        isError={isError}
        onOpen={handleOpen}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCreate={handleCreate}
        onRetry={() => {
          void refetch();
        }}
      />

      {isFormOpen && (
        <StudySpaceFormDialog
          open={isFormOpen}
          onOpenChange={setIsFormOpen}
          studySpace={selectedStudySpace}
        />
      )}

      <DeleteStudySpaceDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        studySpace={selectedStudySpace}
      />
    </section>
  );
}
