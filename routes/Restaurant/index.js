import { Router } from "express";
import tableRoute from "./table.routes.js";

const router = Router();

router.use("/table", tableRoute);

export default router;
