
import mongoose from "mongoose";

import Product from "@/models/Product";
import Category from "@/models/Category";
import { AppError } from "@/utils/AppError";

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function createProduct(input: {
  name: string;
  description: string;
  sku: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  category: string;
  images: { url: string; alt: string }[];
  brand?: string;
  stock: number;
  variants?: {
    name: string;
    sku: string;
    price: number;
    stock: number;
  }[];
  tags?: string[];
  isActive?: boolean;
  isFeatured?: boolean;
}) {
  if (!mongoose.isValidObjectId(input.category)) {
    throw new AppError("Invalid category ID", 400);
  }

  const category = await Category.findOne({
    _id: input.category,
    isActive: true,
  });

  if (!category) {
    throw new AppError("Active category not found", 404);
  }

  if (
    input.compareAtPrice !== undefined &&
    input.compareAtPrice <= input.price
  ) {
    throw new AppError(
      "Compare-at price must be greater than selling price",
      400
    );
  }

  const slug = createSlug(input.name);

  if (!slug) {
    throw new AppError("Invalid product name", 400);
  }

  const existing = await Product.findOne({
    $or: [
      { slug },
      { sku: input.sku.toUpperCase() },
    ],
  });

  if (existing) {
    throw new AppError("Product slug or SKU already exists", 409);
  }

  return Product.create({
    ...input,
    slug,
    sku: input.sku.toUpperCase(),
  });
}

export async function getProducts(filters: {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  page?: number;
  limit?: number;
  featured?: boolean;
}) {
  const page = Math.max(1, filters.page || 1);
  const limit = Math.min(100, Math.max(1, filters.limit || 12));

  const query: Record<string, unknown> = {
    isActive: true,
  };

  if (filters.search?.trim()) {
    const escaped = filters.search.trim().replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const searchRegex = new RegExp(escaped, "i");

    query.$or = [
      { name: searchRegex },
      { description: searchRegex },
      { brand: searchRegex },
      { tags: searchRegex },
    ];
  }

  if (filters.category) {
    if (!mongoose.isValidObjectId(filters.category)) {
      throw new AppError("Invalid category ID", 400);
    }

    query.category = filters.category;
  }

  if (
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined
  ) {
    const priceFilter: Record<string, number> = {};

    if (filters.minPrice !== undefined) {
      priceFilter.$gte = filters.minPrice;
    }

    if (filters.maxPrice !== undefined) {
      priceFilter.$lte = filters.maxPrice;
    }

    if (
      filters.minPrice !== undefined &&
      filters.maxPrice !== undefined &&
      filters.minPrice > filters.maxPrice
    ) {
      throw new AppError("Minimum price cannot exceed maximum price", 400);
    }

    query.price = priceFilter;
  }

  if (filters.featured) {
    query.isFeatured = true;
  }

  const sortOptions: Record<string, Record<string, 1 | -1>> = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    name_asc: { name: 1 },
    name_desc: { name: -1 },
    popular: { numReviews: -1, averageRating: -1 },
  };

  const sort = sortOptions[filters.sort || "newest"] ||
    sortOptions.newest;

  const [products, total] = await Promise.all([
    Product.find(query)
      .select("-__v")
      .populate("category", "name slug")
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    Product.countDocuments(query),
  ]);

  return {
    products,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
  };
}

export async function getProductBySlug(slug: string) {
  const product = await Product.findOne({
    slug,
    isActive: true,
  })
    .populate("category", "name slug")
    .lean();

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return product;
}

export async function updateProduct(
  id: string,
  input: Record<string, unknown>
) {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid product ID", 400);
  }

  const product = await Product.findById(id);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  if (input.category) {
    if (!mongoose.isValidObjectId(String(input.category))) {
      throw new AppError("Invalid category ID", 400);
    }

    const category = await Category.findOne({
      _id: input.category,
      isActive: true,
    });

    if (!category) {
      throw new AppError("Active category not found", 404);
    }
  }

  const nextPrice =
    input.price !== undefined
      ? Number(input.price)
      : product.price;

  const nextCompareAtPrice =
    input.compareAtPrice !== undefined
      ? Number(input.compareAtPrice)
      : product.compareAtPrice;

  if (
    nextCompareAtPrice !== undefined &&
    nextCompareAtPrice !== null &&
    nextCompareAtPrice <= nextPrice
  ) {
    throw new AppError(
      "Compare-at price must be greater than selling price",
      400
    );
  }

  if (input.name) {
    const slug = createSlug(String(input.name));

    const duplicate = await Product.findOne({
      slug,
      _id: { $ne: id },
    });

    if (duplicate) {
      throw new AppError("Product name already exists", 409);
    }

    product.slug = slug;
  }

  if (input.sku) {
    const duplicateSku = await Product.findOne({
      sku: String(input.sku).toUpperCase(),
      _id: { $ne: id },
    });

    if (duplicateSku) {
      throw new AppError("Product SKU already exists", 409);
    }
  }

  // Only fields validated by the Zod schema reach this service.
  product.set(input);

  await product.save();

  return product;
}

export async function deleteProduct(id: string) {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid product ID", 400);
  }

  const product = await Product.findById(id);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  // Soft delete: preserve order history and references.
  product.isActive = false;

  await product.save();

  return { id };
}
