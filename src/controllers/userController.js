import pool from "../config/db.js";
import {
  createUserService,
  deleteUserByIdService,
  getAllUserService,
  getUserByIdService,
  updateUserByIdService,
} from "../models/userModel.js";

const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({
    status,
    message,
    data,
  });
};

export const createUser = async (req, res, next) => {
  const { name, email } = req.body;
  try {
    if (name && email) {
      const newUser = await createUserService(name, email);
      if (!newUser) return handleResponse(res);
      handleResponse(res, 201, "User created successfully", newUser);
    } else {
      let errorMessage = "Invalid input data.";
      if (!name) {
        errorMessage += " Missing name";
      }

      if (!email) {
        errorMessage += " Missing email";
      }
      handleResponse(res, 400, errorMessage);
    }
  } catch (e) {
    next(e);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const result = await getAllUserService();
    if (!result) return handleResponse(res, 404, "Failed to fetch users");
    handleResponse(res, 200, "All users fetched", result);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const user = await getUserByIdService(id);
    if (!user) return handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User fetched", user);
  } catch (error) {
    next(error);
  }
};

export const updateUserById = async (req, res, next) => {
  const { id } = req.params;
  const { name, email } = req.body;

  try {
    const result = await updateUserByIdService(id, name, email);
    if (!result) return handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User updated successfully", result);
  } catch (error) {
    next(error);
  }
};

export const deleteUserById = async (req, res, next) => {
  const { id } = req.params;

  try {
    const result = await deleteUserByIdService(id);
    if (!result) return handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User deleted successfully", result);
  } catch (error) {
    next(error);
  }
};
