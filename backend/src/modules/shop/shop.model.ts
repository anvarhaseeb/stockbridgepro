import mongoose, { Schema, Document } from "mongoose";
import { IShop } from "./shop.types";

export interface ShopDocument extends IShop, Document {}

const ShopSchema = new Schema<ShopDocument>(
  {
    shopName: {
      type: String,
      required: true,
      trim: true,
    },

    ownerName: {
      type: String,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    shopType: {
      type: String,
      enum: ["Retail", "Wholesale"],
      default: "Retail",
    },

    pendingAmount: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model<ShopDocument>("Shop", ShopSchema);
