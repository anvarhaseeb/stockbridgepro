export interface IShop {
  shopName: string;
  ownerName?: string;
  phone?: string;
  address?: string;

  shopType: "Retail" | "Wholesale";

  pendingAmount: number;

  isActive: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}
