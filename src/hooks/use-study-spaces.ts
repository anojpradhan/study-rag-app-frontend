import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";



import type {
  CreateStudySpaceRequest,
  UpdateStudySpaceRequest,
} from "@/types/study-space";
import { createStudySpace, deleteStudySpace, getStudySpace, getStudySpaces, updateStudySpace } from "@/types/study-space-api";

export const studySpaceKeys = {
  all: ["study-spaces"] as const,
  lists: () => [...studySpaceKeys.all, "list"] as const,
  details: () => [...studySpaceKeys.all, "detail"] as const,
  detail: (id: string) => [...studySpaceKeys.details(), id] as const,
};

// Fetch all study spaces.
export function useStudySpaces() {
  return useQuery({
    queryKey: studySpaceKeys.lists(),
    queryFn: getStudySpaces,
  });
}

// Fetch one study space.
export function useStudySpace(studySpaceId: string) {
  return useQuery({
    queryKey: studySpaceKeys.detail(studySpaceId),
    queryFn: () => getStudySpace(studySpaceId),
    enabled: Boolean(studySpaceId),
  });
}

// Create a study space.
export function useCreateStudySpace() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateStudySpaceRequest) => createStudySpace(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: studySpaceKeys.lists(),
      });
    },
  });
}

// Update a study space.
export function useUpdateStudySpace() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      studySpaceId,
      data,
    }: {
      studySpaceId: string;
      data: UpdateStudySpaceRequest;
    }) => updateStudySpace(studySpaceId, data),

    onSuccess: async (updatedStudySpace) => {
      queryClient.setQueryData(
        studySpaceKeys.detail(updatedStudySpace.id),
        updatedStudySpace,
      );

      await queryClient.invalidateQueries({
        queryKey: studySpaceKeys.lists(),
      });
    },
  });
}

// Delete a study space.
export function useDeleteStudySpace() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (studySpaceId: string) => deleteStudySpace(studySpaceId),

    onSuccess: async (_, studySpaceId) => {
      queryClient.removeQueries({
        queryKey: studySpaceKeys.detail(studySpaceId),
      });

      await queryClient.invalidateQueries({
        queryKey: studySpaceKeys.lists(),
      });
    },
  });
}
