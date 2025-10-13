import { Router } from "express";
import tableRoute from "./table.routes.js";
import authRoute from "./auth.route.js";
import categoryRoute from "./category.route.js"

const router = Router();


router.use("/auth", authRoute);
router.use("/table", tableRoute);
router.use("/category", categoryRoute)

export default router;
