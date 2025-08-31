const express = require("express");
const User = require("../models/users");
const router = express.Router();

const {
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateNewUsers,
} = require("../controllers/users");

router.route("/").get(handleGetAllUsers).post(handleCreateNewUsers);

router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateUserById)
  .delete(handleDeleteUserById);

module.exports = router;
