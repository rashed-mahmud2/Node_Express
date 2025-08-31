const mongoose = require("mongoose");

mongoose.set("strictQuery", true);

async function connectMongoDb(url) {
  return mongoose
    .connect(url)
    .then(() => console.log("MongoDB conected"))
    .catch((err) => console.log("Mongo error", err));
}

module.exports = {
  connectMongoDb,
};
