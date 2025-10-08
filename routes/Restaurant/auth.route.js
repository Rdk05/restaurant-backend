import { Router } from "express";
import RestaurantLogin from "../../controllers/Restaurant/auth.controller.js";

const router = Router();

router.post("/login", RestaurantLogin)

export default router;