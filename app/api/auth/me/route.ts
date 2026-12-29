
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

import connectDB from "@/lib/mongodb";
import { errorResponse } from "@/lib/api-response";
import User from "@/models/User";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const token = request.cookies.get("accessToken")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Authentication required" },
        { status: 401 }
      );
    }

    const secret = process.env.ACCESS_TOKEN_SECRET;

    if (!secret) {
      throw new Error("JWT secret is not configured");
    }

    let payload: { userId: string; role: string };

    try {
      payload = jwt.verify(token, secret) as typeof payload;
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const user = await User.findById(payload.userId)
      .select("name email role isActive isEmailVerified")
      .lean();

    if (!user || !user.isActive) {
      return NextResponse.json(
        { success: false, message: "User not found or inactive" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User profile retrieved",
      data: user,
    });
  } catch (error) {
    return errorResponse(error);
  }
}
