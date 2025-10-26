const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const morgan = require("morgan");
const config = require("./configuration/config");
const port = config.port || 8000;
const router = require("./routes");

const app = express();

mongoose.set("strictQuery", true);
mongoose.connect(config.mongoose.url, config.mongoose.options);

mongoose.connection.on("connected", function () {
  console.log("Mongoose default connection open");
});

mongoose.connection.on("error", function (err) {
  console.log("Mongoose default connection error: " + err);
});

mongoose.connection.on("disconnected", function () {
  console.log("Mongoose default connection disconnected");
});

process.on("SIGINT", function () {
  mongoose.connection.close();
});

app.use(morgan("dev"));
app.use(cors({ path: "*" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(`/api`, router);

app.use((err, req, res, next) => {
  const { statusCode = 400, message = "Something went wrong!" } = err;
  res.status(statusCode).json({ message, success: false });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `URL not found (Movie Server).`,
  });
});

app.listen(port, () => {
  console.log(`server listening over http on port ${port}`);
});
