import { Router } from "express";
import restaurantUserRoute from "./restaurant.routes.js"

const router = Router();

router.use("/restaurant", restaurantUserRoute);

export default router;