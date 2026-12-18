
export type UserRole = "Creator" | "Reviewer";

export type RequestStatus =
  | "Draft"
  | "Submitted"
  | "Approved"
  | "Rejected"
  | "Cancelled";

export interface User {
  id: string;
  role: UserRole;
}

export interface Request {
  id: string;
  title: string;
  description: string;
  status: RequestStatus;
  createdBy: string;
  createdAt: string;
}
