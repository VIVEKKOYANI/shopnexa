
import { NextRequest, NextResponse } from "next/server";

import { authenticate } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { errorResponse } from "@/lib/api-response";

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticate(request);

    if (!auth.success) {
      return auth.response;
    }

    await connectDB();

    const user = await User.findById(auth.user.id)
      .select("name email role isEmailVerified createdAt")
      .lean();

    return NextResponse.json({
      success: true,
      message: "Profile retrieved successfully",
      data: user,
    });
  } catch (error) {
    return errorResponse(error);
  }
}
