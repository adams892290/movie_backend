const { catchAsync } = require("../utils/catchAsync");
const { movieService } = require("../services");

module.exports.addMovie = catchAsync(async (req, res) => {
  const data = await movieService.addMovie(req.body);
  res.status(202).json({ success: true, data });
});
module.exports.updateMovie = catchAsync(async (req, res) => {
  const data = await movieService.updateMovie(req.body);
  res.status(202).json({ success: true, data });
});
module.exports.getMovies = catchAsync(async (req, res) => {
  const data = await movieService.getMovies(req.query);
  res.status(202).json({ success: true, data });
});
module.exports.deleteMovie = catchAsync(async (req, res) => {
  const data = await movieService.deleteMovie(req.query);
  res.status(202).json({ success: true, data });
});
