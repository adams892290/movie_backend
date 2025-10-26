const { Booking } = require("../models");

module.exports.createBooking = async (reqBody, user) => {
  let booking = await Booking.create({ ...reqBody, userId: user._id });
  return booking;
};

module.exports.updateBooking = async (reqBody, user) => {
  let theater = await Booking.findOneAndUpdate(
    { _id: reqBody.bookingId, userId: user._id },
    reqBody,
    { new: true },
  );
  return theater;
};

module.exports.getBookings = async (reqQuery, user) => {
  if (reqQuery.bookingId) {
    let booking = await Booking.findOne({ _id: reqQuery.bookingId, userId: user._id });
    return booking;
  } else {
    let bookings = await Booking.find({ userId: user._id });
    return bookings;
  }
};

module.exports.deleteBooking = async (reqQuery, user) => {
  await Theater.findOneAndDelete({ _id: reqQuery.bookingId, userId: user._id });
};
