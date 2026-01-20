import { Router } from "express";
import multer from "multer";
import {
  previewImportTimetables,
  commitImportTimetables,
} from "../Controllers/timetablesController.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
});

router.post("/import", upload.single("file"), previewImportTimetables);
router.post("/import/commit", commitImportTimetables);

export default router;
