export interface CraetaAppliactionCommand {
  applicationDate?: string | null;
  status?: string | null;
  studentId?: number | null;
  internshipOfferId?: number | null;
}

export interface UpdateApplicationCommand {
  id: number;
  applicationDate?: string | null;
  status?: string | null;
  studentId?: number | null;
  internshipOfferId?: number | null;
}

export interface ApplicationResponse {
  id: number;
  applicationDate?: string | null;
  status?: string | null;
  studentId?: number | null;
  internshipOfferId?: number | null;
  studentName?: string | null;
  internshipOfferTitle?: string | null;
}