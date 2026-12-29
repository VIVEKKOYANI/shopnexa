
import { NextRequest, NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import { errorResponse } from "@/lib/api-response";
import { loginSchema } from "@/validators/auth.validator";
import { loginUser } from "@/services/auth.service";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body: unknown = await request.json();
    const validation = loginSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const result = await loginUser(validation.data);

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      data: { user: result.user },
    });

    response.cookies.set("accessToken", result.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });

    response.cookies.set("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/auth",
      maxAge: 30 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
