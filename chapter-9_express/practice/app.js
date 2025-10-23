const express = require("express");
const app = express();
const PORT = 3001;

app.get("/contact-us", (req, res, next) => {
  //   console.log(req.url, req.method);
  res.send(`<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body>
    <form action="/contact-us" method = "POST">
      <label>
        <input type="text" placeholder="enter your name" name="name" />
      </label>
      <label>
        <input type="email" placeholder="enter your email" name="name" />
      </label>
      <br>
      <input type="submit" value="submit" />
    </form>
  </body>
</html>`);
});

app.post("/contact-us", (req, res, next) => {
  console.log("handling /contact-us for  POST", req.url, req.method);
  res.send(
    "<h1>Thanks for filling the details, We will contact you shortly</h1>"
  );
});
app.get("/", (req, res, next) => {
  console.log("first middleware started");
  console.log(req.url, req.method);

  next();
});
app.use("/submit-details", (req, res, next) => {
  console.log(req.url, req.method);
  next();
});
app.use("/product", (req, res, next) => {
  //   console.log(req.url, req.method);
  res.send("<h1>This is product page<h1>");
});
// 4 Now add handling
app.get("/", (req, res, next) => {
  //   console.log(req.url, req.method);
  res.send("<h1>This is product page<h1>");
});

app.listen(PORT, () => {
  console.log(`started listening on port http://localhost:${PORT}`);
});
