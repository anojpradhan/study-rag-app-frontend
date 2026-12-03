export interface StudySpace {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateStudySpaceRequest {
  name: string;
  description?: string | null;
}

export interface UpdateStudySpaceRequest {
  name?: string;
  description?: string | null;
}
