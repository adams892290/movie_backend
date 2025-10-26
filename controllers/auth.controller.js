const { catchAsync } = require("../utils/catchAsync");
const { authService } = require("../services");

module.exports.register = catchAsync(async (req, res) => {
  const data = await authService.register(req.body);
  res.status(202).json({ success: true, data });
});
module.exports.login = catchAsync(async (req, res) => {
  const data = await authService.login(req.body);
  res.status(200).json({ success: true, data });
});
module.exports.logout = catchAsync(async (req, res) => {
  await authService.logout(req.user);
  res.status(200).json({ success: true });
});
module.exports.getUser = catchAsync((req, res) => {
  const user = authService.getUser(req.user);
  res.status(200).json({ success: true, user });
});
