import mongoose, { Schema, Document } from "mongoose";
import { IProduct } from "./product.types";

export interface ProductDocument extends IProduct, Document {}

const ProductSchema = new Schema<ProductDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    flavor: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
    },
    unitPrice: {
      type: Number,
      required: true,
    },
    costPrice: {
      type: Number,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model<ProductDocument>("Product", ProductSchema);
