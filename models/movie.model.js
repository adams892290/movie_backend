const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    genre: { type: String, required: true },
    duration: { type: Number, required: true },
    rating: { type: Number, min: 0, max: 10 },
    releaseDate: { type: Date, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Movie", movieSchema);
