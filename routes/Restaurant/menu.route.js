import { Router } from "express";
import menuController from "../../controllers/Restaurant/menu.controller.js";

const router = Router();

router.post("/create", menuController.createMenu)
router.get("/list", menuController.listMenu)
router.get("/details", menuController.detailsMenu)
router.put("/edit", menuController.editMenu)
router.delete("/delete", menuController.deleteMenu)

export default router