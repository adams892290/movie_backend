const express = require("express");
const router = express.Router();
const validate = require("../middlewares/validate");
const { authController } = require("../controllers");
const { authValidation } = require("../validations");
const { authCheck } = require("../middlewares/auth");

router.post("/register", validate(authValidation.register), authController.register);
router.post("/login", validate(authValidation.login), authController.login);
router.get("/logout", authCheck, authController.logout);
router.get("/user", authCheck, authController.getUser);

module.exports = router;
