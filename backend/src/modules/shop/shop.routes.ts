import { Router } from "express";

import {
  createShop,
  getAllShops,
  getShopById,
  updateShop,
  deleteShop,
} from "./shop.controller";

const router = Router();

router.post("/", createShop);

router.get("/", getAllShops);

router.get("/:id", getShopById);

router.put("/:id", updateShop);

router.delete("/:id", deleteShop);

export default router;
