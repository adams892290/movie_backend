const Joi = require("joi");

module.exports.register = {
  body: Joi.object().keys({
    name: Joi.string().trim().required(),
    email: Joi.string().trim().email().required(),
    phone: Joi.string().trim().required(),
    password: Joi.string().trim().required(),
  }),
};

module.exports.login = {
  body: Joi.object().keys({
    email: Joi.string().trim().email().optional(),
    phone: Joi.string()
      .trim()
      .when("email", {
        is: Joi.exist(),
        then: Joi.optional(),
        otherwise: Joi.required(),
      })
      .messages({
        "any.required": `"phone" or "email" is required`,
      }),
    password: Joi.string().trim().required(),
  }),
};
