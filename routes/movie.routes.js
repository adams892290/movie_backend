const express = require("express");
const router = express.Router();
const validate = require("../middlewares/validate");
const { movieController } = require("../controllers");
const { movieValidation } = require("../validations");
const { userRoles } = require("../configuration/constants");
const { authCheck, authorize } = require("../middlewares/auth");

router.post(
  "/",
  authCheck,
  authorize(userRoles.ADMIN),
  validate(movieValidation.addMovie),
  movieController.addMovie,
);

router.get("/", validate(movieValidation.getMovies), movieController.getMovies);

router.patch(
  "/",
  authCheck,
  authorize(userRoles.ADMIN),
  validate(movieValidation.updateMovie),
  movieController.updateMovie,
);

router.delete(
  "/",
  authCheck,
  authorize(userRoles.ADMIN),
  validate(movieValidation.deleteMovie),
  movieController.deleteMovie,
);

module.exports = router;
