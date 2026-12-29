
import { NextRequest, NextResponse, connection } from "next/server";

import { authenticate, requireAdmin } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/api-response";

import {
  createProductSchema,
} from "@/validators/product.validator";

import {
  createProduct,
  getProducts,
} from "@/services/product.service";

function parseOptionalNumber(value: string | null) {
  if (value === null || value.trim() === "") return undefined;

  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    return NaN;
  }

  return number;
}

export async function GET(request: NextRequest) {
  await connection();

  try {
    const params = request.nextUrl.searchParams;

    const minPrice = parseOptionalNumber(params.get("minPrice"));
    const maxPrice = parseOptionalNumber(params.get("maxPrice"));

    if (Number.isNaN(minPrice) || Number.isNaN(maxPrice)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid price filter",
        },
        { status: 400 }
      );
    }

    const page = Number(params.get("page") || 1);
    const limit = Number(params.get("limit") || 12);

    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid pagination parameters",
        },
        { status: 400 }
      );
    }

    const featuredValue = params.get("featured");

    if (
      featuredValue !== null &&
      featuredValue !== "true" &&
      featuredValue !== "false"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid featured filter",
        },
        { status: 400 }
      );
    }

    const result = await getProducts({
      search: params.get("search") || undefined,
      category: params.get("category") || undefined,
      minPrice,
      maxPrice,
      sort: params.get("sort") || "newest",
      page,
      limit,
      featured: featuredValue === "true",
    });

    return successResponse(
      "Products retrieved successfully",
      result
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
    const validation = createProductSchema.safeParse(body);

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

    const product = await createProduct(validation.data);

    return successResponse(
      "Product created successfully",
      product,
      201
    );
  } catch (error) {
    return errorResponse(error);
  }
}
