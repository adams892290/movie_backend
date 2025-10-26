const { User, Token } = require("../models");
const ApiError = require("../utils/ApiError");
const { generateAuthToken } = require("./token.service");
const { tokenTypes } = require("../configuration/constants");

module.exports.register = async (reqBody) => {
  // const password = reqBody.password;
  // delete reqBody.password;
  // reqBody.password = await bcrypt.hash(reqBody.password, 10);
  let user = await User.findOne({ phone: reqBody.phone });
  if (user) throw new ApiError(400, "User already registered with phone number");
  user = await User.create(reqBody);
  // user.password = password;
  // await user.save();
  user = user.toObject();
  delete user.password;
  const tokens = await generateAuthToken(user);
  return { user, tokens };
};

module.exports.login = async (reqBody) => {
  let user = await User.findOne({
    $or: [
      { email: { $eq: reqBody.email, $ne: undefined } },
      { phone: { $eq: reqBody.phone, $ne: undefined } },
    ],
  });
  if (!user) throw new ApiError(401, "Invalid login credentials");
  const result = await user.isPasswordCorrect(reqBody.password);
  if (!result) throw new ApiError(401, "Invalid login credentials");
  const tokens = await generateAuthToken(user);
  user = user.toObject();
  delete user.password;
  return { user, tokens };
};

module.exports.logout = async (user) => {
  await Token.deleteMany({ user: user._id, type: tokenTypes.REFRESH });
};

module.exports.getUser = (user) => {
  user = user.toObject();
  delete user.password;
  return user;
};
