const Joi = require("joi");
const { bookingStatuses } = require("../configuration/constants");

module.exports.createBooking = {
  body: Joi.object().keys({
    movieId: Joi.string().trim().required(),
    theaterId: Joi.string().trim().required(),
    showTime: Joi.string().required(),
    screenNumber: Joi.string().required(),
    seats: Joi.array().items(Joi.string()).required(),
    totalAmount: Joi.number().required(),
  }),
};

module.exports.getBookings = {
  query: Joi.object().keys({
    bookingId: Joi.string().optional(),
  }),
};

module.exports.deleteBooking = {
  query: Joi.object().keys({
    bookingId: Joi.string().required(),
  }),
};

module.exports.updateBooking = {
  body: Joi.object().keys({
    bookingId: Joi.string().trim().required(),
    status: Joi.string().trim().optional().valid(bookingStatuses.BOOKED, bookingStatuses.CANCELLED),
  }),
};
