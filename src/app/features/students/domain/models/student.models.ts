export interface CreateStudentCommand {
  firstName?: string | null;
  lastName?: string | null;
  universityId?: string | null;
  major?: string | null;
  email?: string | null;
  acceptedInternshipId?: number | null;
}

export interface UpdateStudentCommand {
  id: number;
  firstName?: string | null;
  lastName?: string | null;
  universityId?: string | null;
  major?: string | null;
  email?: string | null;
  acceptedInternshipId?: number | null;
}

export interface StudentResponse {
  id: number;
  firstName?: string | null;
  lastName?: string | null;
  universityId?: string | null;
  major?: string | null;
  email?: string | null;
}
