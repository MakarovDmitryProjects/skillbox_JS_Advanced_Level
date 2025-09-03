const obj = new Array();

console.log(Object.getPrototypeOf(obj) === Array.prototype); // true
console.log(Array.prototype.isPrototypeOf(obj)); // true
console.log(obj instanceof Array); // true
