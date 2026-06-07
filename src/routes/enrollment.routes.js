import express from "express";
import { enroll, myCourses } from "../controllers/enrollment.controller.js";
import verifyUser from "../middlewares/auth.middleware.js";


const router = express.Router();

router.post("/", verifyUser, enroll);
router.get("/my", verifyUser, myCourses);

export default router;