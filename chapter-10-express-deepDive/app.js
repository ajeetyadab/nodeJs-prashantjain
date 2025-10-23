const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  console.log("First dummy middleware", req.url, req.method);
  next();
});

app.use((req, res, next) => {
  console.log("Second Dummy Middleware", req.url, req.method);
  next();
});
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
        <input type="email" placeholder="enter your email" name="email" />
      </label>
      <br>
      <input type="submit" value="submit" />
    </form>
  </body>
</html>`);
});

app.post("/contact-us", (req, res, next) => {
  console.log("first handling ", req.url, req.method, req.body);
  next();
});

/*
in above function  req.body is called before app.use(bodyParser.urlencoded()); it wont work
it will give undefined for req.body

*/

app.use(bodyParser.urlencoded()); // here sequence is important

app.post("/contact-us", (req, res, next) => {
  console.log("handling contact us for post ", req.url, req.method, req.body);
  res.send(`<h1> we will contact you shortly</h1>`);
});

app.listen(PORT, () => {
  console.log(`started listening on http://localhost:${PORT}`);
});
