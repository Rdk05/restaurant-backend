import { Router } from "express";
import tableController from "../../controllers/Restaurant/table.controller.js";

const router = Router();

router.get("/details", tableController.tableDetails);
router.post("/create", tableController.createTable)

export default router;
