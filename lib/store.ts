
import { Request } from "@/types/request";

export const requests: Request[] = [];

export function getRequestById(id: string) {
  return requests.find((request) => request.id === id);
}

export function getAllRequests() {
  return requests;
}
