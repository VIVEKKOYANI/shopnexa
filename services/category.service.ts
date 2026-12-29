
import mongoose from "mongoose";

import Category from "@/models/Category";
import Product from "@/models/Product";
import { AppError } from "@/utils/AppError";

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function createCategory(input: {
  name: string;
  description?: string;
  image?: string;
  parentCategory?: string | null;
  isActive?: boolean;
}) {
  const slug = createSlug(input.name);

  if (!slug) {
    throw new AppError("Invalid category name", 400);
  }

  if (input.parentCategory) {
    if (!mongoose.isValidObjectId(input.parentCategory)) {
      throw new AppError("Invalid parent category ID", 400);
    }

    const parent = await Category.findById(input.parentCategory);

    if (!parent) {
      throw new AppError("Parent category not found", 404);
    }
  }

  const existing = await Category.findOne({ slug });

  if (existing) {
    throw new AppError("Category already exists", 409);
  }

  return Category.create({
    ...input,
    slug,
  });
}

export async function getCategories() {
  return Category.find({ isActive: true })
    .select("name slug description image parentCategory")
    .sort({ name: 1 })
    .lean();
}

export async function getCategoryById(id: string) {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid category ID", 400);
  }

  const category = await Category.findById(id).lean();

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return category;
}

export async function updateCategory(
  id: string,
  input: {
    name?: string;
    description?: string;
    image?: string;
    parentCategory?: string | null;
    isActive?: boolean;
  }
) {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid category ID", 400);
  }

  const category = await Category.findById(id);

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  if (input.parentCategory === id) {
    throw new AppError("Category cannot be its own parent", 400);
  }

  if (input.parentCategory) {
    if (!mongoose.isValidObjectId(input.parentCategory)) {
      throw new AppError("Invalid parent category ID", 400);
    }

    const parent = await Category.findById(input.parentCategory);

    if (!parent) {
      throw new AppError("Parent category not found", 404);
    }
  }

  if (input.name) {
    const slug = createSlug(input.name);

    const duplicate = await Category.findOne({
      slug,
      _id: { $ne: id },
    });

    if (duplicate) {
      throw new AppError("Category name already exists", 409);
    }

    category.name = input.name;
    category.slug = slug;
  }

  if (input.description !== undefined) {
    category.description = input.description;
  }

  if (input.image !== undefined) {
    category.image = input.image;
  }

  if (input.parentCategory !== undefined) {
    category.parentCategory = input.parentCategory
      ? new mongoose.Types.ObjectId(input.parentCategory)
      : null;
  }

  if (input.isActive !== undefined) {
    category.isActive = input.isActive;
  }

  await category.save();

  return category;
}

export async function deleteCategory(id: string) {
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid category ID", 400);
  }

  const category = await Category.findById(id);

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  const [products, children] = await Promise.all([
    Product.exists({ category: id }),
    Category.exists({ parentCategory: id }),
  ]);

  if (products || children) {
    throw new AppError(
      "Cannot delete category with products or child categories",
      409
    );
  }

  await category.deleteOne();

  return { id };
}
