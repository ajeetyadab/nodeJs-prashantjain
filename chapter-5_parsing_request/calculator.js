const add = require("./addition");
console.log(add);
const serverHandler = (req, res) => {
  res.setHeader("content-type", "text/html");

  console.log(req.url);
  if (req.url === "/") {
    res.write("<html>");
    res.write("<body><h1> welcome to home page<h1>");
    res.write('<a href = "/calculator">calculator</a>');
    res.write("</body></html>");
    return res.end();
  } else if (req.url === "/calculator") {
    res.write("<form action = '/submit-calculator' method = 'POST'>");
    res.write("<label> Number 1");
    res.write(
      "<input type = 'text'name = 'number1'placeholder = 'enter a number'>"
    );

    res.write("</label>");
    res.write("<label> Number 2");
    res.write(
      "<input type = 'text'name = 'number2' placeholder = 'enter a number'>"
    );

    res.write("</label>");

    res.write("<input type='submit' value = 'submit'>");
    res.write("</form>");
    return res.end();
  } else if (req.url === "/submit-calculator" && req.method === "POST") {
    const data = [];
    req.on("data", (chunks) => {
      data.push(chunks);
    });
    req.on("end", () => {
      const fullBody = Buffer.concat(data).toString();
      const { number1, number2 } = Object.fromEntries(
        new URLSearchParams(fullBody)
      );
      const displaySum = add(Number(number1), Number(number2));

      res.write(`<h1>sum is ${displaySum}</h1>`);

      res.end();
    });
  }
};

module.exports = { serverHandler };
