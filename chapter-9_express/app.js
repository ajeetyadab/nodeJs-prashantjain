const http = require("http");

// external module
const express = require("express");

// internal module
const serverHandler = require("./user");

const app = express();

app.get("/", (req, res, next) => {
  console.log("came in first middleware", req.url, req.method);
  //   res.send("<p>came from first middleware</p>");
  //   next();
});
app.post("/submit-details", (req, res, next) => {
  console.log("came in second middleware", req.url, req.method);
  res.send("<p>welcome to complete coding node.js series");
});
app.use("/", (req, res, next) => {
  console.log("came in another middleware", req.url, req.method);
  res.send("<p>came from first middleware</p>");
  next();
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`started listening on http://localhost:${PORT}`);
});
