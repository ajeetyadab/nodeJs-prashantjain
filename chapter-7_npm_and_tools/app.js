const http = require("http");
const port = 3001;
const server = http.createServer((req, res) => {
  console.log(req);
});
server.listen(port, () => {
  console.log(`server started lisening on http://localhost:${port}`);
});
