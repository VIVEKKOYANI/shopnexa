
import { NextRequest, NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import { errorResponse } from "@/lib/api-response";
import User from "@/models/User";
import { createHash } from "crypto";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const refreshToken = request.cookies.get("refreshToken")?.value;

    if (refreshToken) {
      const refreshTokenHash = createHash("sha256")
        .update(refreshToken)
        .digest("hex");

      await User.updateOne(
        { refreshTokenHash },
        {
          $unset: {
            refreshTokenHash: 1,
            refreshTokenExpiresAt: 1,
          },
        }
      );
    }

    const response = NextResponse.json({
      success: true,
      message: "Logout successful",
    });

    response.cookies.set("accessToken", "", {
      httpOnly: true,
      path: "/",
      maxAge: 0,
    });

    response.cookies.set("refreshToken", "", {
      httpOnly: true,
      path: "/api/auth",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
