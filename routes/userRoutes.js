const express = require("express");

const {
  createUser,
  updateUser,
  getUserByEmail,
  getUserById,
} = require("../controllers/userController");

const router = express.Router();

router.post("/users/signup", createUser);

router.put("/users/:id", updateUser);

router.get("/users/by-email", getUserByEmail);

router.get("/user/:id", getUserById);

module.exports = router;