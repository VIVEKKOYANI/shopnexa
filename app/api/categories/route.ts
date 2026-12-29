
import { NextRequest, NextResponse, connection } from "next/server";

import { authenticate, requireAdmin } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/api-response";
import {
  createCategorySchema,
} from "@/validators/category.validator";
import {
  createCategory,
  getCategories,
} from "@/services/category.service";

export async function GET() {
  await connection();

  try {
    const categories = await getCategories();

    return successResponse(
      "Categories retrieved successfully",
      categories
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  await connection();

  try {
    const auth = await authenticate(request);

    if (!auth.success) return auth.response;

    const adminError = requireAdmin(auth.user);

    if (adminError) return adminError;

    const body: unknown = await request.json();
    const validation = createCategorySchema.safeParse(body);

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

    const category = await createCategory(validation.data);

    return successResponse(
      "Category created successfully",
      category,
      201
    );
  } catch (error) {
    return errorResponse(error);
  }
}
