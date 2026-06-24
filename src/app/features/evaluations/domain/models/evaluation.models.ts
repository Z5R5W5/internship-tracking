export interface CreateEvaluationCommand {
  score?: number | null;
  comments?: string | null;
  evaluationDate?: string | null;
  supervisorId?: number | null;
  internshipOfferId?: number | null;
}

export interface UpdateEvaluationCommand {
  id: number;
  score?: number | null;
  comments?: string | null;
  evaluationDate?: string | null;
  supervisorId?: number | null;
  internshipOfferId?: number | null;
}

export interface EvaluationResponse {
  id: number;
  score?: number | null;
  comments?: string | null;
  evaluationDate?: string | null;
  supervisorId?: number | null;
  internshipOfferId?: number | null;
  supervisorName?: string | null;
  internshipOfferTitle?: string | null;
}