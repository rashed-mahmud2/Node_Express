const express = require("express");
const { connectToMongoDb } = require("./connection");
const path = require("path");
const cookieParser = require("cookie-parser");
const { checkForAuthentication, restricTo } = require("./middlewares/auth");

// route
const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");

const app = express();
const PORT = 8002;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication)

connectToMongoDb("mongodb://127.0.0.1:27017/short-url");

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use("/url", restricTo(["NORMAL", "ADMIN"]), urlRoute);
app.use("/", staticRoute);
app.use("/users", userRoute);

app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));
