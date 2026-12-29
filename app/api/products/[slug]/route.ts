
import { NextRequest, NextResponse, connection } from "next/server";

import { authenticate, requireAdmin } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/api-response";

import {
  updateProductSchema,
} from "@/validators/product.validator";

import {
  getProductBySlug,
  updateProduct,
  deleteProduct,
} from "@/services/product.service";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  await connection();

  try {
    const { slug } = await context.params;
    const product = await getProductBySlug(slug);

    return successResponse(
      "Product retrieved successfully",
      product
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

    const { slug } = await context.params;

    const existingProduct = await getProductBySlug(slug);

    const body: unknown = await request.json();
    const validation = updateProductSchema.safeParse(body);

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

    const product = await updateProduct(
      String(existingProduct._id),
      validation.data
    );

    return successResponse(
      "Product updated successfully",
      product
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

    const { slug } = await context.params;
    const existingProduct = await getProductBySlug(slug);

    const result = await deleteProduct(
      String(existingProduct._id)
    );

    return successResponse(
      "Product deactivated successfully",
      result
    );
  } catch (error) {
    return errorResponse(error);
  }
}
