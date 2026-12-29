
import { NextRequest, NextResponse, connection } from "next/server";

import { authenticate, requireAdmin } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/api-response";

import {
  updateCategorySchema,
} from "@/validators/category.validator";

import {
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "@/services/category.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  await connection();

  try {
    const auth = await authenticate(request);

    if (!auth.success) return auth.response;

    const adminError = requireAdmin(auth.user);

    if (adminError) return adminError;

    const { id } = await context.params;
    const category = await getCategoryById(id);

    return successResponse(
      "Category retrieved successfully",
      category
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  await connection();

  try {
    const auth = await authenticate(request);

    if (!auth.success) return auth.response;

    const adminError = requireAdmin(auth.user);

    if (adminError) return adminError;

    const { id } = await context.params;
    const body: unknown = await request.json();

    const validation = updateCategorySchema.safeParse(body);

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

    const category = await updateCategory(id, validation.data);

    return successResponse(
      "Category updated successfully",
      category
    );
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  await connection();

  try {
    const auth = await authenticate(request);

    if (!auth.success) return auth.response;

    const adminError = requireAdmin(auth.user);

    if (adminError) return adminError;

    const { id } = await context.params;
    const result = await deleteCategory(id);

    return successResponse(
      "Category deleted successfully",
      result
    );
  } catch (error) {
    return errorResponse(error);
  }
}
