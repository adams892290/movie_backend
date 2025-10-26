const { catchAsync } = require("../utils/catchAsync");
const { bookingService } = require("../services");

module.exports.createBooking = catchAsync(async (req, res) => {
  const data = await bookingService.createBooking(req.body, req.user);
  res.status(202).json({ success: true, data });
});
module.exports.updateBooking = catchAsync(async (req, res) => {
  const data = await bookingService.updateBooking(req.body, req.user);
  res.status(202).json({ success: true, data });
});
module.exports.getBookings = catchAsync(async (req, res) => {
  const data = await bookingService.getBookings(req.query, req.user);
  res.status(202).json({ success: true, data });
});
module.exports.deleteBooking = catchAsync(async (req, res) => {
  const data = await bookingService.deleteBooking(req.query, req.user);
  res.status(202).json({ success: true, data });
});
