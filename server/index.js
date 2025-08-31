// const http = require("http");
// const fs = require("fs");
// const url = require("url");

const express = require("express");

const app = express();

app.get("/", (req, res) => {
  return res.send("Homepage");
});

app.get('/about', (req, res) => {
  return res.send("helllow my name is " + req.query.name.toUpperCase() + " I am " + req.query.age + " years old")
})


// const myHandler = (req, res) => {
//   if (req.url === "/favicon.ico") return res.end();
//   const log = `${Date.now()}: ${req.method} ${req.url} New Req Recieved\n`;
//   const myUrl = url.parse(req.url, true);
//   console.log(myUrl);

//   fs.appendFile("log.txt", log, (err, data) => {
//     switch (myUrl.pathname) {
//       case "/":
//         res.end("Homepage");
//         break;
//       case "/about":
//         const userName = myUrl.query.myname;
//         res.end(`Hi, ${userName}`);
//         break;
//       case "/search":
//         const search = myUrl.query.search_query;
//         res.end(`Here are your result for ${search}`);
//       default:
//         res.end("404 pgae not found");
//     }
//   });
// };

// const myServer = http.createServer(app);

app.listen(8000, () => console.log("server started"));
