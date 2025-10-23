const path = require("path");
const express = require("express");
const rootDir = require("../utils/utilsPath");

const homeRouter = express.Router();

homeRouter.get("/", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views", "home.html"));
  console.log("home path", path.join(rootDir, "views", "home.html"));
});

module.exports = homeRouter;
