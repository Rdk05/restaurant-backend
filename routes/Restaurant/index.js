import { Router } from "express";
import tableRoute from "./table.routes.js";
import authRoute from "./auth.route.js";
import categoryRoute from "./category.route.js"
import menuRoute from "./menu.route.js"

const router = Router();


router.use("/auth", authRoute);
router.use("/table", tableRoute);
router.use("/category", categoryRoute)
router.use("/menu", menuRoute)

export default router;
