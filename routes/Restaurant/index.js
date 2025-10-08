import { Router } from "express";
import tableRoute from "./table.routes.js";
import authRoute from "./auth.route.js";

const router = Router();


router.use("/auth", authRoute);
router.use("/table", tableRoute);

export default router;
