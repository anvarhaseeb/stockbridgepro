import { Request, Response } from "express";
import Shop from "./shop.model";

export const createShop = async (req: Request, res: Response) => {
  try {
    const shop = await Shop.create(req.body);

    res.status(201).json({
      success: true,
      data: shop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create shop",
      error,
    });
  }
};

export const getAllShops = async (req: Request, res: Response) => {
  try {
    const shops = await Shop.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: shops,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch shops",
    });
  }
};

export const getShopById = async (req: Request, res: Response) => {
  try {
    const shop = await Shop.findById(req.params.id);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    res.json({
      success: true,
      data: shop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching shop",
    });
  }
};

export const updateShop = async (req: Request, res: Response) => {
  try {
    const updated = await Shop.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update shop",
    });
  }
};

export const deleteShop = async (req: Request, res: Response) => {
  try {
    const deleted = await Shop.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    res.json({
      success: true,
      message: "Shop deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete shop",
    });
  }
};
