/*create a page that shows a navigation bar of myntra with following links

a.home
b.Men
c.women
d.kids
e.cart

clicking on each link page should navigate to that page and a welcome to section is shown there
*/

const http = require("http");
const port = 3001;

function navbar() {
  return `
  <a href = "/home">Home </a> |
  <a href = "/men">Men </a> |
  <a href = "/women">women </a> |
  <a href = "/kids">kids </a> |
  <a href = "/cart">cart </a> |
  
  `;
}
const server = http.createServer((req, res) => {
  res.setHeader("content-type", "text/html");
  res.write("<html");
  res.write("<head><title>Myntra navigation</title></head>");
  res.write("<body>");
  res.write(navbar());

  if (req.url === "/" || req.url === "/home") {
    res.write("<h1>Welcome to home section<h1>");
  } else if (req.url === "/men") {
    res.write("<h1>welcome to mens section<h1>");
  } else if (req.url === "/women") {
    res.write("<h1>This is women's Section<h1>");
  } else if (req.url === "/kids") {
    res.write("<h1>This is kids's Section<h1>");
    return res.end("");
  } else if (req.url === "/cart") {
    res.write("<h1> All the purchased item is listed below<h1>");
    return res.end("");
  }

  res.write("</body></html>");
  res.end();
});

server.listen(port, "127.0.0.1", () => {
  console.log(`started listening at port http://localhost:${port}`);
});
