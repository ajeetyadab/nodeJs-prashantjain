const http = require("http");
const fs = require("fs");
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
    res.write("<body><h1>Enter your details</h1>");
    res.write("<form action= '/submit-details' method = 'POST'>");
    res.write(
      "<input type = 'text' name = 'username' placeholder = 'enter you name'/><br>"
    );
    res.write('<label for = "male">Male</label>');
    res.write(
      '<input type ="radio" id = "male" name ="gender" value = "male"/>'
    );
    res.write('<label for = "female">Female</label>');
    res.write(
      '<input type ="radio" id = "female" name="gender" value = "female"/>'
    );
    res.write('<input type = "submit" value = "submit">');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (
    req.url.toLowerCase() === "/submit-details" &&
    req.method === "POST"
  ) {
    fs.writeFile("user.txt", "jjjj yadav", (err) => {
      console.log(`error occured${err}`);
      res.statusCode = 302;
      res.setHeader("Location", "/");
      return res.end();
    });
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
