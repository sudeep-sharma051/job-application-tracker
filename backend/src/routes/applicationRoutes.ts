import { Router } from "express";
import {
  getApplications,
  createApplication,
  getApplicationById,
  updateApplication,
  deleteApplication
} from "../controllers/applicationController";

const router = Router();

router.get("/", getApplications);

router.post("/", createApplication);

router.get("/:id", getApplicationById);

router.patch("/:id", updateApplication);

router.delete("/:id", deleteApplication);

export default router;
