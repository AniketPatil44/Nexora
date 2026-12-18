
import { RequestStatus, UserRole } from "@/types/request";

const allowedTransitions: Record<RequestStatus, RequestStatus[]> = {
  Draft: ["Submitted", "Cancelled"],
  Submitted: ["Approved", "Rejected", "Cancelled"],
  Approved: [],
  Rejected: [],
  Cancelled: [],
};

export function validateTransition(
  currentStatus: RequestStatus,
  newStatus: RequestStatus,
  userRole: UserRole
): { valid: boolean; message: string } {

  if (!allowedTransitions[currentStatus].includes(newStatus)) {
    return {
      valid: false,
      message: `Cannot change status from ${currentStatus} to ${newStatus}`,
    };
  }

  if (newStatus === "Submitted" || newStatus === "Cancelled") {
    if (userRole !== "Creator") {
      return {
        valid: false,
        message: "Only Creator can perform this action",
      };
    }
  }

  if (newStatus === "Approved" || newStatus === "Rejected") {
    if (userRole !== "Reviewer") {
      return {
        valid: false,
        message: "Only Reviewer can approve or reject requests",
      };
    }
  }

  return {
    valid: true,
    message: "Status transition is valid",
  };
}
