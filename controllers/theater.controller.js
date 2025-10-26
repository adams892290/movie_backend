const { catchAsync } = require("../utils/catchAsync");
const { theaterService } = require("../services");

module.exports.addTheater = catchAsync(async (req, res) => {
  const data = await theaterService.addTheater(req.body);
  res.status(202).json({ success: true, data });
});
module.exports.updateTheater = catchAsync(async (req, res) => {
  const data = await theaterService.updateTheater(req.body);
  res.status(202).json({ success: true, data });
});
module.exports.getTheaters = catchAsync(async (req, res) => {
  const data = await theaterService.getTheaters(req.query);
  res.status(202).json({ success: true, data });
});
module.exports.deleteTheater = catchAsync(async (req, res) => {
  const data = await theaterService.deleteTheater(req.query);
  res.status(202).json({ success: true, data });
});
