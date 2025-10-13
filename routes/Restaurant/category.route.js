import { Router } from "express";
import categoryController from "../../controllers/Restaurant/category.controller.js";

const router = Router();

router.post("/create", categoryController.createCategory)
router.get("/list", categoryController.categoryList)
router.get("/details", categoryController.categoryDetails)
router.put("/edit", categoryController. categoryEdit)
router.delete("/delete", categoryController. deleteCategory)

export default router;
