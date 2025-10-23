const fs = require("fs");
console.log("1. start the script");

// Synchronous (blocking operation)
console.log("2. reading the file synchronously");
const datasync = fs.readFileSync("user-details.txt", "utf-8");
console.log("3. Synchronous read complete");

// Asynchronous (non-blocking ) operation
console.log("4. Reading file asynchronously");
fs.readFile("user-details.txt", "utf-8", (err, data) => {
  console.log("6. Asynchronous read complete");
});
console.log("5.End of script");
