import { Router } from "express";
import creatRestaurant from "../../controllers/Admin/restaurant.controller.js";

const router = Router();

router.post("/create", creatRestaurant)

export default router;
