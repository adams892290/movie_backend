const { Movie } = require("../models");

module.exports.addMovie = async (reqBody) => {
  let movie = await Movie.create(reqBody);
  // movie = movie.toObject();
  return movie;
};

module.exports.updateMovie = async (reqBody) => {
  let movie = await Movie.findByIdAndUpdate(reqBody.movieId, reqBody, { new: true });
  // movie = movie.toObject();
  return movie;
};

module.exports.getMovies = async (reqQuery) => {
  if (reqQuery.movieId) {
    let movie = await Movie.findById(reqQuery.movieId);
    // movie = movie.toObject();
    return movie;
  } else {
    let movies = await Movie.find({});
    return movies;
  }
};

module.exports.deleteMovie = async (reqQuery) => {
  await Movie.findByIdAndDelete(reqQuery.movieId);
};
