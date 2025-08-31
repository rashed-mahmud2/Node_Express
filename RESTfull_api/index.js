const express = require("express");
const { connectMongoDb } = require("./connection");
const usersRouter = require("./routes/users");
const { logReqRes } = require("./middlewares");

const app = express();
const port = 3000;

//connection
connectMongoDb("mongodb://127.0.0.1:27017/youtube-app-1");

//Middleware
app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"));

//routes
app.use("/api/users", usersRouter);

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
