
import { NextRequest } from "next/server";

import  connectDB  from "@/lib/mongodb";
import { successResponse, errorResponse } from "@/lib/api-response";
import { registerSchema } from "@/validators/auth.validator";
import { registerUser } from "@/services/auth.service";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body: unknown = await request.json();
    const validation = registerSchema.safeParse(body);

    if (!validation.success) {
      return Response.json(
        {
          success: false,
          message: "Validation failed",
          errors: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const user = await registerUser(validation.data);

    return successResponse(
      "Account registered successfully",
      user,
      201
    );
  } catch (error) {
    return errorResponse(error);
  }
}
