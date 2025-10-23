let x = 5;
const runtime = () => {
  if (x === 10) {
    console.log(x);
  } else {
    console.log("x is of different value than 10");
  }
};

module.exports = runtime;
