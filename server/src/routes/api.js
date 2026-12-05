import { Router } from "express";
import { getHealthCheck } from "../controllers/sessionController.js";

const router = Router();

router.get("/health", getHealthCheck);

export default router;