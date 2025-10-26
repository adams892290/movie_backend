const express = require("express");
const router = express.Router();
const validate = require("../middlewares/validate");
const { theaterController } = require("../controllers");
const { theaterValidation } = require("../validations");
const { userRoles } = require("../configuration/constants");
const { authCheck, authorize } = require("../middlewares/auth");

router.post(
  "/",
  authCheck,
  authorize(userRoles.ADMIN),
  validate(theaterValidation.addTheater),
  theaterController.addTheater,
);

router.get("/", validate(theaterValidation.getTheaters), theaterController.getTheaters);

router.patch(
  "/",
  authCheck,
  authorize(userRoles.ADMIN),
  validate(theaterValidation.updateTheater),
  theaterController.updateTheater,
);

router.delete(
  "/",
  authCheck,
  authorize(userRoles.ADMIN),
  validate(theaterValidation.deleteTheater),
  theaterController.deleteTheater,
);

module.exports = router;
