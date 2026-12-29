
import { NextRequest, NextResponse, connection } from "next/server";
import jwt from "jsonwebtoken";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
}

export async function authenticate(
  request: NextRequest
): Promise<
  | { success: true; user: AuthenticatedUser }
  | { success: false; response: NextResponse }
> {
  await connection();
  await connectDB();

  const token = request.cookies.get("accessToken")?.value;

  if (!token) {
    return {
      success: false,
      response: NextResponse.json(
        { success: false, message: "Authentication required" },
        { status: 401 }
      ),
    };
  }

  const secret = process.env.ACCESS_TOKEN_SECRET;

  if (!secret) {
    throw new Error("JWT secret is not configured");
  }

  let payload: { userId: string };

  try {
    payload = jwt.verify(token, secret) as { userId: string };
  } catch {
    return {
      success: false,
      response: NextResponse.json(
        { success: false, message: "Invalid or expired token" },
        { status: 401 }
      ),
    };
  }

  const user = await User.findById(payload.userId)
    .select("name email role isActive")
    .lean();

  if (!user || !user.isActive) {
    return {
      success: false,
      response: NextResponse.json(
        { success: false, message: "User not found or inactive" },
        { status: 401 }
      ),
    };
  }

  return {
    success: true,
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}

export function requireAdmin(user: AuthenticatedUser) {
  if (user.role !== "admin") {
    return NextResponse.json(
      {
        success: false,
        message: "Admin access required",
      },
      { status: 403 }
    );
  }

  return null;
}
