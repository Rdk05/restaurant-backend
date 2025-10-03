import { Router } from "express";
import restaurantRoute from "./routes/Restaurant/index.js"
const router = Router();
// import adminRoute from "./routes/Admin/index.js"
// import userRoute from "./routes/User/index.js"

// router.use("/admin", adminRoute )
router.use("/restaurant", restaurantRoute )
// router.use("/user", userRoute )

export default router;