const url = "https://example.com/products?category=shoes&color=black&page=2";

const param = new URLSearchParams(url.split("?")[1]);
// console.log(param);
// console.log(param.get("category"));
// console.log(param.get("color"));
// console.log(param.get("page"));
console.log(Object.fromEntries(param));
console.log(param.entries());

const paramObject = {};
for (const [key, val] of param.entries()) {
  paramObject[key] = val;
}

console.log(paramObject);
