import { useState } from "react";
import axios from "axios";
import { AlertTriangle } from "lucide-react";

import { useDeleteStudySpace } from "@/hooks/use-study-spaces";
import type { StudySpace } from "@/types/study-space";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DeleteStudySpaceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  studySpace: StudySpace | null;
}

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;

    if (typeof detail === "string") {
      return detail;
    }
  }

  return "Unable to delete this study space. Please try again.";
}

export function DeleteStudySpaceDialog({
  open,
  onOpenChange,
  studySpace,
}: DeleteStudySpaceDialogProps) {
  const deleteMutation = useDeleteStudySpace();
  const [apiError, setApiError] = useState("");

  async function handleDelete() {
    if (!studySpace) return;

    setApiError("");

    try {
      await deleteMutation.mutateAsync(studySpace.id);
      onOpenChange(false);
    } catch (error) {
      setApiError(getErrorMessage(error));
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    if (deleteMutation.isPending) return;

    if (!nextOpen) {
      setApiError("");
    }

    onOpenChange(nextOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertTriangle className="size-5" />
          </div>

          <DialogTitle>Delete study space?</DialogTitle>

          <DialogDescription>
            Are you sure you want to delete{" "}
            <span className="font-medium text-foreground">
              {studySpace?.name ?? "this study space"}
            </span>
            ? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <p className="text-sm leading-6 text-muted-foreground">
          All documents, conversations, and associated study-space data may also
          be permanently deleted.
        </p>

        {apiError && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
          >
            {apiError}
          </p>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={deleteMutation.isPending}
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={!studySpace || deleteMutation.isPending}
          >
            {deleteMutation.isPending ? "Deleting..." : "Delete study space"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
