const testingSyntax = require("./syntax");
const runTime = require("./runtime");
const runtimeError = require("./runtimeError");
const http = require("http");
const port = 3000;
const server = http.createServer((req, res) => {
  console.log(req.url, req.method);
  //   testingSyntax();
  //   runTime();
  runtimeError();
});

server.listen(port, () => {
  console.log(`started listening on http://localhost:${port}`);
});
