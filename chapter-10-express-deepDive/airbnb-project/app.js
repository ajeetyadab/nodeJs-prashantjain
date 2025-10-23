// external modules

const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;
const userRouter = require("./routes/userRouter");
const { hostRouter } = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtil");
app.use((req, res, next) => {
  console.log(req.url, req.method);
  next();
});

app.use(express.urlencoded()); // here we can use urlencoded on express itself instead of body parser

/*
const body parser = require("body-parser")
* when we aere using  body-parser module this code  "app.use(bodyparser.urlencoder)"
was running after the form page 
* But when we use express.urlencode we can run it from start using app.use(express.urlencoder)
*/

// app.get("/", (req, res, next) => {
//   res.send(`<h1>welcome to airbnb</h1>
//     <a href = "/host/add-home">add Home </a>`);
// });

// using router

app.use(userRouter);
/*
why app.get(userrouter) syntax wont work 
Because app.get(userRouter) is not how routers are mounted in Express.
A router is not a path string.
app.get() expects (path, handler).
But userRouter is an entire mini-application (a Router object),
not a handler, so Express doesn’t know what to do with it.
*/

// app.get("/host/add-home", (req, res, next) => {
//   res.send(`
//     <h1> Register your Home here: </h1>
//     <form action="/host/add-home" method = "POST">
//     <input type = "text" name = "houseName" placeholder = "Enter name of your house"/>
//     <input type = "submit" />

//     </form>
//     `);
// });

app.use("/host", hostRouter);

app.use((req, res, next) => {
  res.status(404).sendFile(pathUtil.join(rootDir, "views", "404.html"));
});

// app.post("/host/add-home", (req, res, next) => {
//   console.log(req.body);
//   res.send(
//     `
//     <h1> Home registered successfully</h1>
//     <a href = "/">Go to home<a/>
//     `
//   );
// });
/*

here only one router is used to handle both the request get and post



*/

app.listen(PORT, () => {
  console.log(`server started listening on http://localhost:${PORT}`);
});
