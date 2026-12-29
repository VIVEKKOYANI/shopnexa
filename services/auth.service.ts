
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomBytes, createHash } from "crypto";

import User from "@/models/User";
import { AppError } from "@/utils/AppError";
import type { SafeUser } from "@/types/auth";

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;

if (!ACCESS_TOKEN_SECRET || !REFRESH_TOKEN_SECRET) {
  throw new Error("JWT secrets are missing from environment variables");
}

const ACCESS_TOKEN_EXPIRY = "15m";
const REFRESH_TOKEN_EXPIRY_DAYS = 30;

function createAccessToken(user: {
  _id: unknown;
  role: "customer" | "admin";
}) {
  return jwt.sign(
    {
      userId: String(user._id),
      role: user.role,
    },
    ACCESS_TOKEN_SECRET!,
    { expiresIn: ACCESS_TOKEN_EXPIRY }
  );
}

function createRefreshToken() {
  return randomBytes(64).toString("hex");
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function safeUser(user: {
  _id: unknown;
  name: string;
  email: string;
  role: "customer" | "admin";
}): SafeUser {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
}) {
  const existingUser = await User.findOne({
    email: input.email,
  }).lean();

  if (existingUser) {
    throw new AppError("Email is already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(input.password, 12);

  const user = await User.create({
    name: input.name,
    email: input.email,
    password: hashedPassword,
    role: "customer",
  });

  return safeUser(user);
}

export async function loginUser(input: {
  email: string;
  password: string;
}) {
  const user = await User.findOne({
    email: input.email,
  }).select("+password");

  if (!user || !user.isActive) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordValid = await bcrypt.compare(
    input.password,
    user.password
  );

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken();

  const refreshTokenHash = hashToken(refreshToken);

  const expiresAt = new Date(
    Date.now() + REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000
  );

  await User.updateOne(
    { _id: user._id },
    {
      $set: {
        refreshTokenHash,
        refreshTokenExpiresAt: expiresAt,
      },
    }
  );

  return {
    user: safeUser(user),
    accessToken,
    refreshToken,
  };
}

export async function logoutUser(userId: string) {
  await User.updateOne(
    { _id: userId },
    {
      $unset: {
        refreshTokenHash: 1,
        refreshTokenExpiresAt: 1,
      },
    }
  );
}

export async function rotateRefreshToken(oldToken: string) {
  const oldTokenHash = hashToken(oldToken);

  const newRefreshToken = createRefreshToken();
  const newRefreshTokenHash = hashToken(newRefreshToken);

  const expiresAt = new Date(
    Date.now() +
      REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000
  );

  // Atomic rotation: an old token can only be used once.
  const user = await User.findOneAndUpdate(
    {
      refreshTokenHash: oldTokenHash,
      refreshTokenExpiresAt: { $gt: new Date() },
      isActive: true,
    },
    {
      $set: {
        refreshTokenHash: newRefreshTokenHash,
        refreshTokenExpiresAt: expiresAt,
      },
    },
    {
      new: true,
    }
  );

  if (!user) {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  return {
    user: safeUser(user),
    accessToken: createAccessToken(user),
    refreshToken: newRefreshToken,
  };
}
