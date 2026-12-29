
import {
  NextRequest,
  NextResponse,
  connection,
} from "next/server";

import { unstable_rethrow } from "next/navigation";
import jwt from "jsonwebtoken";

import connectDB from "@/lib/mongodb";
import { errorResponse } from "@/lib/api-response";
import User from "@/models/User";

export async function GET(request: NextRequest) {
  // Wait for an actual request before accessing request data.
  await connection();

  // Read cookie outside try/catch so Next.js can handle
  // its internal prerender interruption correctly.
  const token = request.cookies.get("accessToken")?.value;

  if (!token) {
    return NextResponse.json(
      {
        success: false,
        message: "Authentication required",
      },
      { status: 401 }
    );
  }

  try {
    await connectDB();

    const secret = process.env.ACCESS_TOKEN_SECRET;

    if (!secret) {
      throw new Error("JWT secret is not configured");
    }

    let payload: { userId: string; role: string };

    try {
      payload = jwt.verify(token, secret) as typeof payload;
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired token",
        },
        { status: 401 }
      );
    }

    const user = await User.findById(payload.userId)
      .select("name email role isActive isEmailVerified")
      .lean();

    if (!user || !user.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found or inactive",
        },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User profile retrieved successfully",
      data: user,
    });
  } catch (error) {
    unstable_rethrow(error);
    return errorResponse(error);
  }
}