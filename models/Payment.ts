
import mongoose, {
  Schema,
  Model,
  Document,
  Types,
} from "mongoose";

/**
 * Payment Model
 *
 * Stores payment transaction details.
 * PayPal payment verification is handled
 * securely by backend services.
 */

export interface IPayment extends Document {
  order: Types.ObjectId;
  user: Types.ObjectId;

  provider: "paypal";

  paypalOrderId?: string;
  paypalCaptureId?: string;

  amount: number;
  currency: string;

  status:
    | "pending"
    | "approved"
    | "completed"
    | "failed"
    | "refunded";

  payerEmail?: string;
  paypalPayerId?: string;
  failureReason?: string;

  createdAt: Date;
  updatedAt: Date;
}

const paymentSchema = new Schema<IPayment>(
  {
    order: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },

    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    provider: {
      type: String,
      enum: ["paypal"],
      default: "paypal",
      required: true,
    },

    paypalOrderId: {
      type: String,
      trim: true,
    },

    paypalCaptureId: {
      type: String,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },

    currency: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      minlength: 3,
      maxlength: 3,
      default: "USD",
    },

    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "completed",
        "failed",
        "refunded",
      ],
      default: "pending",
      required: true,
    },

    payerEmail: {
      type: String,
      lowercase: true,
      trim: true,
    },

    paypalPayerId: {
      type: String,
      trim: true,
    },

    failureReason: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Prevent duplicate PayPal Order IDs.
paymentSchema.index(
  { paypalOrderId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      paypalOrderId: { $type: "string" },
    },
  }
);

// Prevent duplicate PayPal Capture IDs.
paymentSchema.index(
  { paypalCaptureId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      paypalCaptureId: { $type: "string" },
    },
  }
);

// Query payments by order and creation date.
paymentSchema.index({
  order: 1,
  createdAt: -1,
});

// Query a user's payment history.
paymentSchema.index({
  user: 1,
  createdAt: -1,
});

// Filter payments by status.
paymentSchema.index({
  status: 1,
});

// Reuse existing model during Next.js hot reload.
const Payment: Model<IPayment> =
  mongoose.models.Payment ||
  mongoose.model<IPayment>("Payment", paymentSchema);

export default Payment;