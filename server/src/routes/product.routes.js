import { Router } from "express";
import { getProducts, seedProducts } from "../controllers/product.controller.js";

const router = Router();

router.get("/", getProducts);
router.post("/seed", seedProducts); // temporary for testing

export default router;