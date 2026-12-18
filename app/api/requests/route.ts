
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";

import { createRequestSchema } from "@/lib/validation";
import { requests } from "@/lib/store";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = createRequestSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: result.error.flatten(),
        },
        { status: 400 }
      );
    }

    const newRequest = {
      id: randomUUID(),
      title: result.data.title,
      description: result.data.description,
      status: "Draft" as const,
      createdBy: "creator-1",
      createdAt: new Date().toISOString(),
    };

    requests.push(newRequest);

    return NextResponse.json(
      {
        success: true,
        message: "Request created successfully",
        data: newRequest,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request payload",
      },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    data: requests,
  });
}
