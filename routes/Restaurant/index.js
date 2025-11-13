import { Router } from "express";
import tableRoute from "./table.routes.js";
import authRoute from "./auth.route.js";
import categoryRoute from "./category.route.js"
import menuRoute from "./menu.route.js"
import { isLoggedIn } from "../../middlewares/IsLoggedIn.js";

const router = Router();


router.use("/auth", authRoute);
router.use("/table", isLoggedIn, tableRoute);
router.use("/category",isLoggedIn, categoryRoute)
router.use("/menu",isLoggedIn, menuRoute)

export default router;
