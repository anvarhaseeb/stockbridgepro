export interface IProduct {
  name: string;
  flavor?: string;
  category?: string;
  unitPrice: number; // selling price
  costPrice: number; // production cost
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
