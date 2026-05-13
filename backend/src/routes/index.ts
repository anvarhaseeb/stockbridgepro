import { Router } from "express";
import productRoutes from "../modules/product/product.routes";
import shopRoutes from "../modules/shop/shop.routes";
import productionRoutes from "../modules/production/production.routes";

const router = Router();

router.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

router.use("/products", productRoutes);
router.use("/shops", shopRoutes);
router.use("/productions", productionRoutes);

export default router;
