import { apiClient } from "@/lib/api-client";
import type {
  CreateStudySpaceRequest,
  StudySpace,
  UpdateStudySpaceRequest,
} from "@/types/study-space";

export async function getStudySpaces(): Promise<StudySpace[]> {
  const response = await apiClient.get<StudySpace[]>("/study-spaces/");
  return response.data;
}

export async function getStudySpace(studySpaceId: string): Promise<StudySpace> {
  const response = await apiClient.get<StudySpace>(
    `/study-spaces/${studySpaceId}`,
  );

  return response.data;
}

export async function createStudySpace(
  data: CreateStudySpaceRequest,
): Promise<StudySpace> {
  const response = await apiClient.post<StudySpace>("/study-spaces/", data);
  return response.data;
}

export async function updateStudySpace(
  studySpaceId: string,
  data: UpdateStudySpaceRequest,
): Promise<StudySpace> {
  const response = await apiClient.patch<StudySpace>(
    `/study-spaces/${studySpaceId}`,
    data,
  );

  return response.data;
}

export async function deleteStudySpace(studySpaceId: string): Promise<void> {
  await apiClient.delete(`/study-spaces/${studySpaceId}`);
}
