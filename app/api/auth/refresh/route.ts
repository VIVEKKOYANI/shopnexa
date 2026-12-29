
import { NextRequest, NextResponse, connection } from "next/server";

import { errorResponse } from "@/lib/api-response";
import { rotateRefreshToken } from "@/services/auth.service";

export async function POST(request: NextRequest) {
  await connection();

  try {
    const oldToken = request.cookies.get("refreshToken")?.value;

    if (!oldToken) {
      return NextResponse.json(
        { success: false, message: "Refresh token not found" },
        { status: 401 }
      );
    }

    const result = await rotateRefreshToken(oldToken);

    const response = NextResponse.json({
      success: true,
      message: "Token refreshed successfully",
      data: {
        user: result.user,
      },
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
