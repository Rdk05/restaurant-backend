import { Router } from "express";
import tableController from "../../controllers/Restaurant/table.controller.js";

const router = Router();

router.post("/create", tableController.createTable)
router.get("/list", tableController.tableList);
router.get("/details", tableController.tableDetails)

export default router;
