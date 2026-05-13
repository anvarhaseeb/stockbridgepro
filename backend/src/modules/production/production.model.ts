import mongoose, { Schema, Document } from "mongoose";
import { IProduction } from "./production.types";

export interface ProductionDocument extends IProduction, Document {}

const ProductionSchema = new Schema<ProductionDocument>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    productName: {
      type: String,
      required: true,
      trim: true,
    },

    productionDate: {
      type: Date,
      required: true,
    },

    quantityProduced: {
      type: Number,
      required: true,
      min: 1,
    },

    remarks: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model<ProductionDocument>(
  "Production",
  ProductionSchema,
);
