import express from "express";
import { UserController } from "../controllers/user.controller.js";
import { verifyToken, authorizeRoles } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(verifyToken);

router.get("/", authorizeRoles("admin"), UserController.getAll);

router.get("/:id", UserController.getById);

router.put("/:id", UserController.update);
router.delete("/:id", UserController.delete);

export default router;
