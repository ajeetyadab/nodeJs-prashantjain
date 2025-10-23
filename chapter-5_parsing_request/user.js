const fs = require("fs");
const { buffer } = require("stream/consumers");

// function requestListner(req, res) {
//   console.log(req);
//   process.exit(); // stops the event loop
// }

const serverHandler = (req, res) => {
  console.log(req.url, req.method);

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
    // const body = [];
    let body = "";
    req.on("data", (chunk) => {
      // to read streamed data
      // console.log(chunk);
      // body.push(chunk);
      body += chunk;
    });

    req.on("end", () => {
      // const fullBody = Buffer.concat(body).toString();
      // console.log(fullBody);
      // const params = new URLSearchParams(fullBody);
      // const jsonObject = Object.fromEntries(params);
      // console.log(jsonObject);
      console.log(body);
      const params = new URLSearchParams(body);
      const jsonObject = Object.fromEntries(params);
      console.log(jsonObject);

      fs.writeFile("user.json", JSON.stringify(jsonObject), (err) => {
        if (err) console.log(err);
      });
    });
    // fs.writeFileSync("user.txt", "Ajeet yadav");

    res.statusCode = 302;
    res.setHeader("Location", "/");
    res.end();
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
};

module.exports = {
  handler: serverHandler,
  extra: "extra",
};
