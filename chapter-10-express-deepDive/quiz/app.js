const path = require("path");
const express = require("express");
const rootPath = require("./utils/utilsPath");
const homeRoute = require("./router/homeRouter");
const contactUsRouter = require("./router/contactUsRouter");

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  console.log(req.url, req.method);
  next();
});

app.use(express.urlencoded());

app.use(homeRoute);
app.use(contactUsRouter);
app.use(contactUsRouter);
app.use((req, res, next) => {
  res.status(404).sendFile(path.join(rootPath, "views", "404.html"));
});

app.listen(PORT, () => {
  console.log(`started listening on http://localhost:${PORT}`);
});
