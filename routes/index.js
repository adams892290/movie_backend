const router = require("express").Router();
const authRoutes = require("./auth.routes");
const movieRoutes = require("./movie.routes");
const theaterRoutes = require("./theater.routes");
const bookingRoutes = require("./booking.routes");

const routes = [
  {
    path: "/auth",
    route: authRoutes,
  },
  {
    path: "/movie",
    route: movieRoutes,
  },
  {
    path: "/theater",
    route: theaterRoutes,
  },
  {
    path: "/booking",
    route: bookingRoutes,
  },
];

routes.forEach((obj) => {
  router.use(obj.path, obj.route);
});

module.exports = router;
