
import mongoose, {
  Schema,
  Model,
  Document,
} from "mongoose";

// Product image interface
export interface IProductImage {
  url: string;
  alt: string;
}

// Product variant interface
export interface IProductVariant {
  name: string;
  sku: string;
  price: number;
  stock: number;
}

// Product document interface
export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  sku: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  category: mongoose.Types.ObjectId;
  images: IProductImage[];
  brand?: string;
  stock: number;
  variants: IProductVariant[];
  tags: string[];
  averageRating: number;
  numReviews: number;
  isActive: boolean;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Image schema
const productImageSchema = new Schema<IProductImage>(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },

    alt: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
  },
  { _id: false }
);

// Product variant schema
const productVariantSchema = new Schema<IProductVariant>({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },

  sku: {
    type: String,
    required: true,
    uppercase: true,
    trim: true,
  },

  price: {
    type: Number,
    required: true,
    min: 0,
  },

  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
});

// Main product schema
const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      minlength: 2,
      maxlength: 200,
    },

    slug: {
      type: String,
      required: [true, "Product slug is required"],
      lowercase: true,
      trim: true,
      maxlength: 220,
    },

    description: {
      type: String,
      required: [true, "Product description is required"],
      trim: true,
      maxlength: 5000,
    },

    sku: {
      type: String,
      required: [true, "Product SKU is required"],
      uppercase: true,
      trim: true,
    },

    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: 0,
    },

    compareAtPrice: {
      type: Number,
      min: 0,
    },

    currency: {
      type: String,
      default: "USD",
      uppercase: true,
      trim: true,
      minlength: 3,
      maxlength: 3,
    },

    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Product category is required"],
    },

    images: {
      type: [productImageSchema],
      validate: {
        validator: (images: IProductImage[]) =>
          images.length >= 1 && images.length <= 10,
        message: "Product must have between 1 and 10 images",
      },
    },

    brand: {
      type: String,
      trim: true,
      maxlength: 100,
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
      validate: {
        validator: Number.isInteger,
        message: "Stock must be an integer",
      },
    },

    variants: {
      type: [productVariantSchema],
      default: [],
    },

    tags: {
      type: [String],
      default: [],
    },

    averageRating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },

    numReviews: {
      type: Number,
      min: 0,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Product validation
productSchema.pre("validate", function () {
  if (
    this.compareAtPrice !== undefined &&
    this.compareAtPrice <= this.price
  ) {
    this.invalidate(
      "compareAtPrice",
      "Compare price must be greater than selling price"
    );
  }

  const variantSkus = this.variants.map(
    (variant) => variant.sku
  );

  if (new Set(variantSkus).size !== variantSkus.length) {
    this.invalidate(
      "variants",
      "Variant SKUs must be unique within a product"
    );
  }
});

// Database indexes
productSchema.index({ slug: 1 }, { unique: true });
productSchema.index({ sku: 1 }, { unique: true });
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ isActive: 1, isFeatured: 1 });
productSchema.index({ price: 1 });

// Reuse existing model during development
const Product: Model<IProduct> =
  mongoose.models.Product ||
  mongoose.model<IProduct>("Product", productSchema);

export default Product;
