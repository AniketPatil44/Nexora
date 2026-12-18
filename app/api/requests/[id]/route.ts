
import { NextRequest, NextResponse } from "next/server";
import { getRequestById } from "@/lib/store";
import { validateTransition } from "@/lib/workflow";
import { RequestStatus, UserRole } from "@/types/request";
import { z } from "zod";

const updateSchema = z.object({
  status: z.enum([
    "Submitted",
    "Approved",
    "Rejected",
    "Cancelled",
  ]),
  role: z.enum(["Creator", "Reviewer"]),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const result = updateSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid input",
          errors: result.error.flatten(),
        },
        { status: 400 }
      );
    }

    const existingRequest = getRequestById(id);

    if (!existingRequest) {
      return NextResponse.json(
        { success: false, message: "Request not found" },
        { status: 404 }
      );
    }

    const newStatus = result.data.status as RequestStatus;
    const role = result.data.role as UserRole;

    const validation = validateTransition(
      existingRequest.status,
      newStatus,
      role
    );

    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          message: validation.message,
        },
        { status: 403 }
      );
    }

    existingRequest.status = newStatus;

    return NextResponse.json({
      success: true,
      message: "Request status updated successfully",
      data: existingRequest,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request" },
      { status: 400 }
    );
  }
}
