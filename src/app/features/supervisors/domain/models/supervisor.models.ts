export interface CreateSupervisorCommand {
  fullName?: string | null;
  email?: string | null;
  role?: string | null;
  internshipOfferId?: number | null;
}

export interface UpdateSupervisorCommand {
  id: number;
  fullName?: string | null;
  email?: string | null;
  role?: string | null;
  internshipOfferId?: number | null;
}

export interface SupervisorResponse {
  id: number;
  fullName?: string | null;
  email?: string | null;
  role?: string | null;
  internshipOfferId?: number | null;
}