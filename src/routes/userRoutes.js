import express from "express";
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById,
} from "../controllers/userController.js";
import validateUser from "../middlewares/inputValidation.js";

const router = express.Router();

router.post("/user", validateUser, createUser);
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id", validateUser, updateUserById);
router.delete("/users/:id", deleteUserById);

export default router;
