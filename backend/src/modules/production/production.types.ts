import mongoose from "mongoose";

export interface IProduction {
  productId: mongoose.Types.ObjectId;

  productName: string;

  productionDate: Date;

  quantityProduced: number;

  remarks?: string;

  createdAt?: Date;
  updatedAt?: Date;
}
