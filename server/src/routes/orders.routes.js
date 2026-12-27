import { Router } from "express";
import * as orders from "../controllers/orders.controller.js";
import { checkId } from "../middleware/checkId.js";

const router = Router();

router.get("/", orders.list);
router.get("/:id", checkId, orders.getOne);
router.post("/", orders.create);
router.patch("/:id", checkId, orders.update);
router.delete("/:id", checkId, orders.remove);

export default router;
