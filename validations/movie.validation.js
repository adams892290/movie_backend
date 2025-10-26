const Joi = require("joi");

module.exports.addMovie = {
  body: Joi.object().keys({
    title: Joi.string().trim().required(),
    genre: Joi.string().trim().required(),
    duration: Joi.number().required(),
    rating: Joi.number().required(),
    releaseDate: Joi.string().required(),
  }),
};

module.exports.getMovies = {
  query: Joi.object().keys({
    movieId: Joi.string().optional(),
  }),
};

module.exports.deleteMovie = {
  query: Joi.object().keys({
    movieId: Joi.string().required(),
  }),
};

module.exports.updateMovie = {
  body: Joi.object().keys({
    movieId: Joi.string().trim().required(),
    title: Joi.string().trim().optional(),
    genre: Joi.string().trim().optional(),
    duration: Joi.number().optional(),
    rating: Joi.number().optional(),
    releaseDate: Joi.string().optional(),
  }),
};
