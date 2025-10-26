const mongoose = require("mongoose");
const { tokenTypes } = require("../configuration/constants");

const tokenSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    token: {
      type: String,
      required: true,
      index: true,
    },
    expires: {
      type: Date,
      required: true,
    },
    type: {
      type: String,
      enum: [tokenTypes.REFRESH],
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Token", tokenSchema);
