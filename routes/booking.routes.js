const express = require("express");
const router = express.Router();
const validate = require("../middlewares/validate");
const { bookingController } = require("../controllers");
const { bookingValidation } = require("../validations");
const { authCheck, authorize } = require("../middlewares/auth");
const { userRoles } = require("../configuration/constants");

router.post(
  "/",
  authCheck,
  authorize(userRoles.USER),
  validate(bookingValidation.createBooking),
  bookingController.createBooking,
);

router.get(
  "/",
  authCheck,
  authorize(userRoles.USER),
  validate(bookingValidation.getBookings),
  bookingController.getBookings,
);

router.patch(
  "/",
  authCheck,
  authorize(userRoles.USER),
  validate(bookingValidation.updateBooking),
  bookingController.updateBooking,
);

router.delete(
  "/",
  authCheck,
  authorize(userRoles.USER),
  validate(bookingValidation.deleteBooking),
  bookingController.deleteBooking,
);

module.exports = router;
