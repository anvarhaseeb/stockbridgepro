import { Router } from "express";

import {
  createProduction,
  getAllProductions,
  getProductionById,
  deleteProduction,
} from "./production.controller";

const router = Router();

router.post("/", createProduction);

router.get("/", getAllProductions);

router.get("/:id", getProductionById);

router.delete("/:id", deleteProduction);

export default router;
