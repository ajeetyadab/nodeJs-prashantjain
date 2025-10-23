const http = require("http");
const PORT = 3000;

// function requestListner(req, res) {
//   console.log(req);
//   process.exit(); // stops the event loop
// }

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);

  //   process.exit(); // stops the event loop
  if (req.url === "/") {
    res.setHeader("content-type", "text/html");
    res.write("<html>");
    res.write("<head><title>complete coding</title></head>");
    res.write("<body><h1>welcome home</h1><body>");
    res.write("</html>");
    return res.end();
  } else if (req.url === "/products") {
    res.setHeader("content-type", "text/html");
    res.write("<html>");
    res.write("<head><title>complete coding</title></head>");
    res.write("<body><h1>welcome products</h1><body>");
    res.write("</html>");
    return res.end();
  } else {
    res.setHeader("content-type", "text/html");
    res.write("<html>");
    res.write("<head><title>complete coding</title></head>");
    res.write("<body><h1>like/ share /subscribe</h1><body>");
    res.write("</html>");
    return res.end();
  }
});

server.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});
