const { Token } = require("../models");
const jwt = require("jsonwebtoken");
const config = require("../configuration/config");
const { catchAsync } = require("../utils/catchAsync");
const { tokenTypes, userRoles } = require("../configuration/constants");

module.exports.authCheck = catchAsync(async (req, res, next) => {
  let token;
  if (req.headers.authorization) token = req.headers.authorization;
  const payload = jwt.verify(token, config.jwt.secret);
  const tokenDoc = await Token.findOne({
    user: payload.sub,
    type: tokenTypes.REFRESH,
  }).populate("user");
  req.user = tokenDoc.user;
  next();
});

module.exports.authorize = (role) => (req, res, next) => {
  if (req.user.role !== role) {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};
