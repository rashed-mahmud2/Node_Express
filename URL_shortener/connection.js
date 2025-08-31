const mongoose = require("mongoose");

async function connectToMongoDb(url) {
  return mongoose
    .connect(url)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("something went wrong", err));
}

module.exports = {
  connectToMongoDb,
};
