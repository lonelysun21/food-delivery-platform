import { Router } from "express";
import * as restaurants from "../controllers/restaurants.controller.js";
import { checkId } from "../middleware/checkId.js";

const router = Router();

router.get("/", restaurants.list);
router.get("/:id", checkId, restaurants.getOne);
router.post("/", restaurants.create);
router.patch("/:id", checkId, restaurants.update);
router.delete("/:id", checkId, restaurants.remove);

export default router;
