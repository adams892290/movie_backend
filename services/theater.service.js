const { Theater } = require("../models");

module.exports.addTheater = async (reqBody) => {
  let theater = await Theater.create(reqBody);
  return theater;
};

module.exports.updateTheater = async (reqBody) => {
  let theater = await Theater.findByIdAndUpdate(reqBody.theaterId, reqBody, { new: true });
  return theater;
};

module.exports.getTheaters = async (reqQuery) => {
  if (reqQuery.theaterId) {
    let theater = await Theater.findById(reqQuery.theaterId);
    return theater;
  } else {
    let theaters = await Theater.find({});
    return theaters;
  }
};

module.exports.deleteTheater = async (reqQuery) => {
  await Theater.findByIdAndDelete(reqQuery.theaterId);
};
