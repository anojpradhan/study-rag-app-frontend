import { useEffect, useState } from "react";
import axios from "axios";

import {
  useCreateStudySpace,
  useUpdateStudySpace,
} from "@/hooks/use-study-spaces";
import type { StudySpace } from "@/types/study-space";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface StudySpaceFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  studySpace?: StudySpace | null;
}

interface FormValues {
  name: string;
  description: string;
}

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;

    if (typeof detail === "string") {
      return detail;
    }

    if (Array.isArray(detail) && detail.length > 0) {
      return detail
        .map((item: { msg?: string }) => item.msg)
        .filter(Boolean)
        .join(" ");
    }
  }

  return "Something went wrong. Please try again.";
}

export function StudySpaceFormDialog({
  open,
  onOpenChange,
  studySpace,
}: StudySpaceFormDialogProps) {
  const isEditing = Boolean(studySpace);

  const createMutation = useCreateStudySpace();
  const updateMutation = useUpdateStudySpace();

  const isPending = createMutation.isPending || updateMutation.isPending;

  const [values, setValues] = useState<FormValues>({
    name: "",
    description: "",
  });

  const [nameError, setNameError] = useState("");
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (open) {
      setValues({
        name: studySpace?.name ?? "",
        description: studySpace?.description ?? "",
      });

      setNameError("");
      setApiError("");
    }
  }, [open, studySpace]);

  function handleChange(field: keyof FormValues, value: string) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    if (field === "name") {
      setNameError("");
    }

    setApiError("");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = values.name.trim();
    const description = values.description.trim();

    if (!name) {
      setNameError("Please enter a study space name.");
      return;
    }

    if (name.length > 100) {
      setNameError("The name must not exceed 100 characters.");
      return;
    }

    setNameError("");
    setApiError("");

    try {
      if (studySpace) {
        await updateMutation.mutateAsync({
          studySpaceId: studySpace.id,
          data: {
            name,
            description: description || null,
          },
        });
      } else {
        await createMutation.mutateAsync({
          name,
          description: description || null,
        });
      }

      onOpenChange(false);
    } catch (error) {
      setApiError(getErrorMessage(error));
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit study space" : "Create study space"}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? "Update the name or description of your study space."
              : "Create a dedicated workspace to organize your learning materials."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="study-space-name" className="text-sm font-medium">
              Name <span className="text-destructive">*</span>
            </label>

            <Input
              id="study-space-name"
              placeholder="e.g. Machine Learning"
              value={values.name}
              onChange={(event) => handleChange("name", event.target.value)}
              maxLength={100}
              disabled={isPending}
              aria-invalid={Boolean(nameError)}
              className="h-10"
              autoFocus
            />

            {nameError && (
              <p className="text-xs text-destructive">{nameError}</p>
            )}

            <p className="text-xs text-muted-foreground">
              {values.name.length}/100 characters
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="study-space-description"
              className="text-sm font-medium"
            >
              Description{" "}
              <span className="text-muted-foreground">(optional)</span>
            </label>

            <Textarea
              id="study-space-description"
              placeholder="What are you planning to study in this space?"
              value={values.description}
              onChange={(event) =>
                handleChange("description", event.target.value)
              }
              rows={4}
              disabled={isPending}
              className="resize-none"
            />
          </div>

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
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={isPending}>
              {isPending
                ? "Saving..."
                : isEditing
                  ? "Save changes"
                  : "Create study space"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
