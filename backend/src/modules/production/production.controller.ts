import { Request, Response } from "express";

import Production from "./production.model";
import Product from "../product/product.model";

export const createProduction = async (req: Request, res: Response) => {
  try {
    const { productId, productionDate, quantityProduced, remarks } = req.body;

    // Find product
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Create production entry
    const production = await Production.create({
      productId: product._id,
      productName: product.name,
      productionDate,
      quantityProduced,
      remarks,
    });

    res.status(201).json({
      success: true,
      data: production,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create production entry",
      error,
    });
  }
};

export const getAllProductions = async (req: Request, res: Response) => {
  try {
    const productions = await Production.find().sort({ productionDate: -1 });

    res.json({
      success: true,
      data: productions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch production entries",
    });
  }
};

export const getProductionById = async (req: Request, res: Response) => {
  try {
    const production = await Production.findById(req.params.id);

    if (!production) {
      return res.status(404).json({
        success: false,
        message: "Production entry not found",
      });
    }

    res.json({
      success: true,
      data: production,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching production entry",
    });
  }
};

export const deleteProduction = async (req: Request, res: Response) => {
  try {
    const deleted = await Production.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Production entry not found",
      });
    }

    res.json({
      success: true,
      message: "Production entry deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete production entry",
    });
  }
};
