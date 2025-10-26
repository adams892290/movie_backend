const mongoose = require("mongoose");
const { bookingStatuses } = require("../configuration/constants");

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true,
    },
    theaterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Theatre",
      required: true,
    },
    showTime: {
      type: Date,
      required: true,
    },
    screenNumber: {
      type: String,
      required: true,
    },
    seats: [String],
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: [bookingStatuses.BOOKED, bookingStatuses.CANCELLED],
      default: bookingStatuses.BOOKED,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Booking", bookingSchema);
