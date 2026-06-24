export interface CreateInternshipOfferCommand {
  title?: string | null;
  description?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  location?: string | null;
  requiredStudentsCount?: number | null;
  companyId?: number | null;
}

export interface UpdateInternshipCommand {
  id: number;
  title?: string | null;
  description?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  location?: string | null;
  requiredStudentsCount?: number | null;
  companyId?: number | null;
  isActive?: boolean | null;
}

export interface InternshipResponse {
  id: number;
  title?: string | null;
  description?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  location?: string | null;
  requiredStudentsCount?: number | null;
  companyId?: number | null;
  companyName?: string | null;
}