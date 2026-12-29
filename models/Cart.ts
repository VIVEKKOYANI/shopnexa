
import mongoose, {
  Schema,
  Model,
  Document,
} from "mongoose";

// Cart item interface
export interface ICartItem {
  product: mongoose.Types.ObjectId;
  quantity: number;
  variantSku?: string;
}

// Cart document interface
export interface ICart extends Document {
  user: mongoose.Types.ObjectId;
  items: ICartItem[];
  createdAt: Date;
  updatedAt: Date;
}

// Cart item schema
const cartItemSchema = new Schema<ICartItem>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Quantity must be an integer",
      },
    },

    variantSku: {
      type: String,
      uppercase: true,
      trim: true,
    },
  },
  {
    _id: false,
  }
);

// Main cart schema
const cartSchema = new Schema<ICart>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    items: {
      type: [cartItemSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// User index
cartSchema.index(
  { user: 1 },
  { unique: true }
);

// Reuse existing model during development
const Cart: Model<ICart> =
  mongoose.models.Cart ||
  mongoose.model<ICart>("Cart", cartSchema);

export default Cart;
