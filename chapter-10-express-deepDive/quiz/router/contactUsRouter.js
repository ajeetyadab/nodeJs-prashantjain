const path = require("path");
const express = require("express");
const rootPath = require("../utils/utilsPath");

const contactUsRouter = express.Router();

contactUsRouter.get("/contact-us", (req, res, next) => {
  res.sendFile(path.join(rootPath, "views", "contact-us.html"));
});

contactUsRouter.post("/contact-us", (req, res, next) => {
  console.log(req.body);
  res.sendFile(path.join(rootPath, "views", "contact-success.html"));
});
module.exports = contactUsRouter;
