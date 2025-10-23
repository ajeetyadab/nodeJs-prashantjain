console.log("1. start of script");
// Microtask que (promise)
Promise.resolve().then(() => {
  console.log("2.microtask 1");
});
// Timer queue
setTimeout(() => {
  console.log("3.Timer1");
}, 0);

// I/O queve
const fs = require("fs");
fs.readFile("user-details.txt", "utf-8", (error, data) => {
  console.log("4. I/O operations");
});

// check queue
setImmediate(() => console.log("5.Immediate 1"));
//close queue
process.on("exit", (code) => {
  console.log("6.exit event");
});

console.log("7.End of script");
