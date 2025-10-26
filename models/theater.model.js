const mongoose = require("mongoose");

const theatreSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
    },
    screens: [
      {
        screenNumber: Number,
        seats: Number,
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Theatre", theatreSchema);
