import { Router } from "express";
import tableDetails from "../../controllers/Restaurant/table.controller.js";

const router = Router();

router.get("/details", tableDetails);

export default router;
