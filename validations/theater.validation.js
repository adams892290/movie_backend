const Joi = require("joi");

module.exports.addTheater = {
  body: Joi.object().keys({
    name: Joi.string().trim().required(),
    location: Joi.string().trim().required(),
    screens: Joi.array()
      .items(
        Joi.object().keys({
          screenNumber: Joi.number().required(),
          seats: Joi.number().required(),
        }),
      )
      .required(),
  }),
};

module.exports.getTheaters = {
  query: Joi.object().keys({
    theaterId: Joi.string().optional(),
  }),
};

module.exports.deleteTheater = {
  query: Joi.object().keys({
    theaterId: Joi.string().required(),
  }),
};

module.exports.updateTheater = {
  body: Joi.object().keys({
    theaterId: Joi.string().trim().required(),
    name: Joi.string().trim().optional(),
    location: Joi.string().trim().optional(),
    screens: Joi.array()
      .items(
        Joi.object().keys({
          screenNumber: Joi.number().required(),
          seats: Joi.number().required(),
        }),
      )
      .optional(),
  }),
};
