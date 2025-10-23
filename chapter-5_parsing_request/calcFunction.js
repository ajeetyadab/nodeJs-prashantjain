const http = require("http");

const { serverHandler } = require("./calculator");
const port = 3001;
const server = http.createServer(serverHandler);
server.listen(port, "127.0.0.1", () => {
  console.log(`started listening on http://localhost:${port}`);
});
