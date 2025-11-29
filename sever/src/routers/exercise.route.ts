import express from "express";
import { ExerciseController } from "../controllers/Exercise.Controller";

const router = express.Router();

// POST /api/exercises
router.post("/exercises", ExerciseController.createExercise);
router.post("/group", ExerciseController.createExerciseGroup);
router.get("/exercises/level/:level", ExerciseController.getExerciseGroupsByLevel);
router.get("/exercises/group/:id", ExerciseController.getExerciseGroupsById);
// get tat ca
router.get("/exercises/all/group", ExerciseController.getAllExerciseGroups);
export default router;
