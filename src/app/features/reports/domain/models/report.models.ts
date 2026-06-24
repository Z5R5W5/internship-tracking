export interface CreateReportCommand {
  title?: string | null;
  content?: string | null;
  submissionDate?: string | null;
  reportType?: string | null;
  studentId?: number | null;
}

export interface UpdateReportCommand {
  id: number;
  title?: string | null;
  content?: string | null;
  submissionDate?: string | null;
  reportType?: string | null;
  studentId?: number | null;
}

export interface ReportResponse {
  id: number;
  title?: string | null;
  content?: string | null;
  submissionDate?: string | null;
  reportType?: string | null;
  studentId?: number | null;
  studrntName?: string | null;
}