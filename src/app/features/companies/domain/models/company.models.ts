export interface CreateCompanyCommand {
  name?: string | null;
  contactEmail?: string | null;
  address?: string | null;
}

export interface UpdateCompanyCommand {
  id: number;
  name?: string | null;
  contactEmail?: string | null;
  address?: string | null;
}

export interface CompanyResponse {
  id: number;
  name?: string | null;
  contactEmail?: string | null;
  address?: string | null;
}