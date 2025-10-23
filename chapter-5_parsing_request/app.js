const http = require("http");
const { handler, extra } = require("./user");

const port = 3000;
console.log(extra);
const server = http.createServer(handler);
server.listen(port, "127.0.0.1", () => {
  console.log(`server created on http://localhost:${port}`);
});
