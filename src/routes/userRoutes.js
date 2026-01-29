const mongoose = require("mongoose");
const express = require("express");
const {
  registerUser,
  userLogin,
  userProfile,
  updateProfile,
  deleteProfile
} = require("../controllers/userController");
const auth = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", userLogin);
router.get("/", auth, userProfile);
router.put("/update", auth, updateProfile);
router.delete("/delete", auth, deleteProfile);



module.exports = router;
