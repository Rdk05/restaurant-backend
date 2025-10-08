import { Router } from "express";
import restaurantController from "../../controllers/Admin/restaurant.controller.js";


const router = Router();

router.post("/create", restaurantController.creatRestaurant)
router.get("/list", restaurantController.restaurantList )
router.get("/details", restaurantController.detailsRestaurant )
router.put("/edit", restaurantController.editRestaurant )
router.delete("/delete", restaurantController.deleteRestaurant )

export default router;
